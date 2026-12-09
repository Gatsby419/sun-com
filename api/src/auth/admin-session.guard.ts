import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { Request } from "express";
import { AuthService } from "./auth.service";
import { readSessionToken } from "./session-cookie";

@Injectable()
export class AdminSessionGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const user = await this.authService.currentUser(readSessionToken(request));
    if (user.accountType !== "ADMIN") {
      throw new ForbiddenException("Administrator access is required.");
    }
    return true;
  }
}
