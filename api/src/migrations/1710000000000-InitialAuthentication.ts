import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialAuthentication1710000000000 implements MigrationInterface {
  name = "InitialAuthentication1710000000000";

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto"`);
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "full_name" varchar(160) NOT NULL,
        "email" varchar(320) NOT NULL,
        "phone" varchar(32) NOT NULL,
        "password_hash" varchar(256) NOT NULL,
        "account_type" varchar(32) NOT NULL,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_users_email" UNIQUE ("email"),
        CONSTRAINT "CHK_users_account_type" CHECK ("account_type" IN ('HOMEOWNER', 'INSTALLATION_COMPANY', 'ADMIN'))
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "company_profiles" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL,
        "company_name" varchar(180) NOT NULL,
        "registration_number" varchar(80),
        "approval_status" varchar(16) NOT NULL DEFAULT 'PENDING',
        "created_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_company_profiles_user_id" UNIQUE ("user_id"),
        CONSTRAINT "FK_company_profiles_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE,
        CONSTRAINT "CHK_company_profiles_approval_status" CHECK ("approval_status" IN ('PENDING', 'APPROVED', 'REJECTED', 'SUSPENDED'))
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "auth_sessions" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL,
        "token_hash" char(64) NOT NULL,
        "expires_at" timestamptz NOT NULL,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_auth_sessions_token_hash" UNIQUE ("token_hash"),
        CONSTRAINT "FK_auth_sessions_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE
      )
    `);
    await queryRunner.query(`CREATE INDEX "IDX_auth_sessions_user_id" ON "auth_sessions" ("user_id")`);
    await queryRunner.query(`CREATE INDEX "IDX_auth_sessions_expires_at" ON "auth_sessions" ("expires_at")`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "IDX_auth_sessions_expires_at"`);
    await queryRunner.query(`DROP INDEX "IDX_auth_sessions_user_id"`);
    await queryRunner.query(`DROP TABLE "auth_sessions"`);
    await queryRunner.query(`DROP TABLE "company_profiles"`);
    await queryRunner.query(`DROP TABLE "users"`);
  }
}
