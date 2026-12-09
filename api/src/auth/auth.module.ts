import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { AuthSession } from "./auth-session.entity";
import { AdminCompaniesController } from "./admin-companies.controller";
import { AdminSessionGuard } from "./admin-session.guard";
import { CompanyProfile } from "./company-profile.entity";
import { User } from "./user.entity";

@Module({
  imports: [TypeOrmModule.forFeature([User, CompanyProfile, AuthSession])],
  controllers: [AuthController, AdminCompaniesController],
  providers: [AuthService, AdminSessionGuard],
})
export class AuthModule {}
