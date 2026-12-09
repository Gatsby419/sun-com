import {
  ConflictException,
  Injectable,
  NotFoundException,
  OnModuleInit,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { createHash, randomBytes } from "node:crypto";
import { DataSource, Repository } from "typeorm";
import { LoginDto, RegisterDto } from "./auth.dto";
import { AuthSession } from "./auth-session.entity";
import { CompanyApprovalStatus, CompanyProfile } from "./company-profile.entity";
import { hashPassword, verifyPassword } from "./password";
import { AccountType, User } from "./user.entity";

const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

export type AuthenticatedUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  accountType: AccountType;
  companyName: string | null;
  companyApprovalStatus: string | null;
};

@Injectable()
export class AuthService implements OnModuleInit {
  private dummyPasswordHash = "";

  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(CompanyProfile)
    private readonly companies: Repository<CompanyProfile>,
    @InjectRepository(AuthSession)
    private readonly sessions: Repository<AuthSession>,
  ) {}

  async onModuleInit(): Promise<void> {
    this.dummyPasswordHash = await hashPassword(randomBytes(32).toString("base64url"));
  }

  async register(input: RegisterDto): Promise<{ token: string; user: AuthenticatedUser }> {
    const email = input.email.trim().toLowerCase();
    const passwordHash = await hashPassword(input.password);

    try {
      return await this.dataSource.transaction(async (manager) => {
        const userRepository = manager.getRepository(User);
        const companyRepository = manager.getRepository(CompanyProfile);
        const sessionRepository = manager.getRepository(AuthSession);

        const user = await userRepository.save(
          userRepository.create({
            fullName: input.name.trim(),
            email,
            phone: input.phone.trim(),
            passwordHash,
            accountType: input.accountType,
          }),
        );

        let companyProfile: CompanyProfile | null = null;
        if (input.accountType === "INSTALLATION_COMPANY") {
          companyProfile = await companyRepository.save(
            companyRepository.create({
              userId: user.id,
              companyName: input.companyName!.trim(),
              registrationNumber: input.registrationNumber?.trim() || null,
              approvalStatus: "PENDING",
            }),
          );
        }

        const token = randomBytes(32).toString("base64url");
        await sessionRepository.save(
          sessionRepository.create({
            userId: user.id,
            tokenHash: this.hashToken(token),
            expiresAt: new Date(Date.now() + SESSION_DURATION_SECONDS * 1000),
          }),
        );

        return {
          token,
          user: this.toAuthenticatedUser(user, companyProfile),
        };
      });
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "23505"
      ) {
        throw new ConflictException("An account with this email already exists.");
      }
      throw error;
    }
  }

  async login(input: LoginDto): Promise<{ token: string; user: AuthenticatedUser }> {
    const user = await this.users
      .createQueryBuilder("user")
      .addSelect("user.passwordHash")
      .leftJoinAndSelect("user.companyProfile", "companyProfile")
      .where("user.email = :email", { email: input.email.trim().toLowerCase() })
      .getOne();

    if (!user) {
      await verifyPassword(input.password, this.dummyPasswordHash);
      throw new UnauthorizedException("Email or password is incorrect.");
    }

    if (!(await verifyPassword(input.password, user.passwordHash))) {
      throw new UnauthorizedException("Email or password is incorrect.");
    }

    const token = randomBytes(32).toString("base64url");
    await this.sessions.save(
      this.sessions.create({
        userId: user.id,
        tokenHash: this.hashToken(token),
        expiresAt: new Date(Date.now() + SESSION_DURATION_SECONDS * 1000),
      }),
    );

    return {
      token,
      user: this.toAuthenticatedUser(user, user.companyProfile ?? null),
    };
  }

  async currentUser(token: string | undefined): Promise<AuthenticatedUser> {
    if (!token) throw new UnauthorizedException("Sign in to continue.");

    const tokenHash = this.hashToken(token);
    const session = await this.sessions.findOne({ where: { tokenHash } });
    if (!session) throw new UnauthorizedException("Sign in to continue.");

    if (session.expiresAt.getTime() <= Date.now()) {
      await this.sessions.delete({ id: session.id });
      throw new UnauthorizedException("Your session has expired. Please sign in again.");
    }

    const user = await this.users.findOne({
      where: { id: session.userId },
      relations: { companyProfile: true },
    });
    if (!user) throw new UnauthorizedException("Sign in to continue.");

    return this.toAuthenticatedUser(user, user.companyProfile ?? null);
  }

  async logout(token: string | undefined): Promise<void> {
    if (!token) return;
    await this.sessions.delete({ tokenHash: this.hashToken(token) });
  }

  async pendingCompanies(): Promise<Array<{
    id: string;
    companyName: string;
    registrationNumber: string | null;
    createdAt: Date;
  }>> {
    return this.companies.find({
      where: { approvalStatus: "PENDING" },
      order: { createdAt: "ASC" },
      select: ["id", "companyName", "registrationNumber", "createdAt"],
    });
  }

  async setCompanyApproval(
    id: string,
    status: Extract<CompanyApprovalStatus, "APPROVED" | "REJECTED">,
  ): Promise<{ id: string; companyName: string; approvalStatus: CompanyApprovalStatus }> {
    const company = await this.companies.findOne({ where: { id } });
    if (!company) throw new NotFoundException("Company application not found.");
    company.approvalStatus = status;
    const saved = await this.companies.save(company);
    return {
      id: saved.id,
      companyName: saved.companyName,
      approvalStatus: saved.approvalStatus,
    };
  }

  private hashToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }

  private toAuthenticatedUser(
    user: User,
    company: CompanyProfile | null,
  ): AuthenticatedUser {
    return {
      id: user.id,
      name: user.fullName,
      email: user.email,
      phone: user.phone,
      accountType: user.accountType,
      companyName: company?.companyName ?? null,
      companyApprovalStatus: company?.approvalStatus ?? null,
    };
  }
}
