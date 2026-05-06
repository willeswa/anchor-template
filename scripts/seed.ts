/**
 * Seed the local dev database with mock data.
 *
 * Usage: pnpm tsx scripts/seed.ts
 */

import { createDatabase } from "@anchor/db";

const databaseUrl = process.env.DATABASE_URL ?? "postgres://anchor:anchor@localhost:5432/anchor";

async function main() {
  const _db = createDatabase(databaseUrl);
  console.log("Connected to", databaseUrl);
  console.log("TODO: insert mock app_user, person, conversation rows.");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
