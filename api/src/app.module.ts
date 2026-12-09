import { Module, OnModuleInit } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DataSource, MigrationExecutor } from "typeorm";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AuthModule } from "./auth/auth.module";
import { User } from "./auth/user.entity";
import { CompanyProfile } from "./auth/company-profile.entity";
import { AuthSession } from "./auth/auth-session.entity";
import { InitialAuthentication1710000000000 } from "./migrations/1710000000000-InitialAuthentication";
import { getDatabaseOptions } from "./database-options";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      ...getDatabaseOptions(),
      autoLoadEntities: true,
      synchronize: false,
      migrations: [InitialAuthentication1710000000000],
      entities: [User, CompanyProfile, AuthSession],
    }),
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly dataSource: DataSource) {}

  async onModuleInit(): Promise<void> {
    if (process.env.VERCEL_ENV !== "production" && process.env.RUN_MIGRATIONS !== "true") {
      return;
    }

    const queryRunner = this.dataSource.createQueryRunner();
    try {
      await queryRunner.startTransaction();
      // Serialize migrations across cold starts using the same transaction as the schema changes.
      await queryRunner.query("SELECT pg_advisory_xact_lock(1710000000000)");
      await new MigrationExecutor(this.dataSource, queryRunner).executePendingMigrations();
      await queryRunner.commitTransaction();
    } catch (error) {
      if (queryRunner.isTransactionActive) await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
