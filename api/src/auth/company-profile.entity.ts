import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./user.entity";

export type CompanyApprovalStatus = "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";

@Entity({ name: "company_profiles" })
export class CompanyProfile {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "user_id", type: "uuid", unique: true })
  userId!: string;

  @OneToOne(() => User, (user) => user.companyProfile, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ name: "company_name", type: "varchar", length: 180 })
  companyName!: string;

  @Column({ name: "registration_number", type: "varchar", length: 80, nullable: true })
  registrationNumber!: string | null;

  @Column({ name: "approval_status", type: "varchar", length: 16, default: "PENDING" })
  approvalStatus!: CompanyApprovalStatus;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;
}
