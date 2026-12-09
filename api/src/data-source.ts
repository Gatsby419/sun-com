import "dotenv/config";
import "reflect-metadata";
import { DataSource } from "typeorm";
import { AuthSession } from "./auth/auth-session.entity";
import { CompanyProfile } from "./auth/company-profile.entity";
import { User } from "./auth/user.entity";
import { InitialAuthentication1710000000000 } from "./migrations/1710000000000-InitialAuthentication";
import { getDatabaseOptions } from "./database-options";

const dataSource = new DataSource({
  ...getDatabaseOptions(),
  entities: [User, CompanyProfile, AuthSession],
  migrations: [InitialAuthentication1710000000000],
  synchronize: false,
});

export default dataSource;
