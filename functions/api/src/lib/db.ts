import { createDatabase } from "@anchor/db";
import { env } from "@/env";

export const db = createDatabase(env.DATABASE_URL);
export type Db = typeof db;
