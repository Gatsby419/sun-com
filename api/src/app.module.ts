import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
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
      migrationsRun: process.env.RUN_MIGRATIONS === "true",
      entities: [User, CompanyProfile, AuthSession],
    }),
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
