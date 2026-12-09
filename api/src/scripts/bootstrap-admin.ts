import "dotenv/config";
import "reflect-metadata";
import dataSource from "../data-source";
import { User } from "../auth/user.entity";
import { hashPassword } from "../auth/password";

async function bootstrapAdmin(): Promise<void> {
  const email = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim().toLowerCase();
  const name = process.env.BOOTSTRAP_ADMIN_NAME?.trim();
  const password = process.env.BOOTSTRAP_ADMIN_PASSWORD;

  if (!email || !name || !password || password.length < 12) {
    throw new Error(
      "Set BOOTSTRAP_ADMIN_EMAIL, BOOTSTRAP_ADMIN_NAME, and a BOOTSTRAP_ADMIN_PASSWORD of at least 12 characters.",
    );
  }

  await dataSource.initialize();
  try {
    const repository = dataSource.getRepository(User);
    const user = await repository.findOne({ where: { email } });
    const passwordHash = await hashPassword(password);

    if (user) {
      user.fullName = name;
      user.passwordHash = passwordHash;
      user.accountType = "ADMIN";
      await repository.save(user);
    } else {
      await repository.save(
        repository.create({
          fullName: name,
          email,
          phone: "0000000000",
          passwordHash,
          accountType: "ADMIN",
        }),
      );
    }

    console.log(`Administrator account provisioned: ${email}`);
  } finally {
    await dataSource.destroy();
  }
}

bootstrapAdmin().catch((error: unknown) => {
  console.error("Administrator bootstrap failed.", error);
  process.exitCode = 1;
});
