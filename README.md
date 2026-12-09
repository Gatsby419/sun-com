This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## SunCom API and database

1. Copy `api/.env.example` to `api/.env` and set a strong local database password.
2. Docker Compose reads that same password from `api/.env` and exposes PostgreSQL only on localhost.
3. Start PostgreSQL with `npm run db:up` (Docker Compose required).
4. Run the initial schema migration with `npm run api:migrate`.
5. Set `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_NAME`, and `BOOTSTRAP_ADMIN_PASSWORD` in `api/.env`, then run `npm run api:admin:bootstrap`.
6. Start the API with `npm run api:dev`.
7. Copy `.env.example` to `.env.local`, then start the frontend with `npm run dev`.

The API listens on port 3001. Registration, login, current-session lookup, and logout are served under `/api/auth`. Session cookies are HTTP-only; passwords are stored as scrypt hashes. Installation-company accounts require SunCom approval before the company portal is enabled.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Vercel deployment

[Open SunCom on Vercel](https://sun-com-git-master-gatsbys-projects-42c59604.vercel.app/)

Vercel deploys the Next.js frontend from `master`. The frontend project uses the Next.js preset, and `.vercelignore` excludes `api/` from its build. Deploy the API in a second Vercel project with Root Directory set to `api`, where `api/vercel.json` selects the NestJS preset.

Login and registration require a hosted NestJS API and PostgreSQL database. The Vercel production frontend defaults to `https://sun-com-1orp-iota.vercel.app`. To use another API, set `ACCOUNT_API_ORIGIN` to its HTTPS origin without the `/api` suffix, then redeploy. Next.js forwards `/api/*` to the hosted service so that login cookies use the SunCom domain. Verify the connection at `/api/health` on the frontend.

Connect the Neon integration to the API project so it receives `DATABASE_URL` in Production. The API applies pending migrations at startup on Vercel Production. Use `RUN_MIGRATIONS=true` to enable the same behavior in other environments.
