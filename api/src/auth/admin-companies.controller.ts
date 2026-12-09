import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  UseGuards,
} from "@nestjs/common";
import { AdminSessionGuard } from "./admin-session.guard";
import { AuthService } from "./auth.service";
import { CompanyApprovalDto } from "./company-approval.dto";

@Controller("admin/companies")
@UseGuards(AdminSessionGuard)
export class AdminCompaniesController {
  constructor(private readonly authService: AuthService) {}

  @Get("pending")
  pending() {
    return this.authService.pendingCompanies();
  }

  @Patch(":id/approval")
  updateApproval(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() input: CompanyApprovalDto,
  ) {
    return this.authService.setCompanyApproval(id, input.status);
  }
}
