import { IsIn } from "class-validator";

export class CompanyApprovalDto {
  @IsIn(["APPROVED", "REJECTED"])
  status!: "APPROVED" | "REJECTED";
}
