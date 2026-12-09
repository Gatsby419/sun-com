import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { CompanyProfile } from "./company-profile.entity";

export type AccountType = "HOMEOWNER" | "INSTALLATION_COMPANY" | "ADMIN";

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "full_name", type: "varchar", length: 160 })
  fullName!: string;

  @Column({ type: "varchar", length: 320, unique: true })
  email!: string;

  @Column({ type: "varchar", length: 32 })
  phone!: string;

  @Column({ name: "password_hash", type: "varchar", length: 256, select: false })
  passwordHash!: string;

  @Column({ name: "account_type", type: "varchar", length: 32 })
  accountType!: AccountType;

  @OneToOne(() => CompanyProfile, (profile) => profile.user)
  companyProfile?: CompanyProfile;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt!: Date;
}
