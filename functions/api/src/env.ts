import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace"]).default("info"),

  API_PORT: z.coerce.number().int().positive().default(8080),
  API_PUBLIC_URL: z.string().url().default("http://localhost:8080"),
  WEB_PUBLIC_URL: z.string().url().default("http://localhost:5173"),

  DATABASE_URL: z.string().url(),
  JWT_SIGNING_KEY: z.string().min(16),

  // Optional in dev — required in production deploys
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  GOOGLE_OAUTH_REDIRECT: z.string().url().optional(),
  MICROSOFT_CLIENT_ID: z.string().optional(),
  MICROSOFT_CLIENT_SECRET: z.string().optional(),
  MICROSOFT_OAUTH_REDIRECT: z.string().url().optional(),
  VERTEX_AI_PROJECT: z.string().optional(),
  VERTEX_AI_LOCATION: z.string().default("europe-west1"),
  VERTEX_AI_MODEL_DEFAULT: z.string().default("gemini-2.5-flash"),
  VERTEX_AI_MODEL_POLISH: z.string().default("gemini-2.5-pro"),
  MAILGUN_API_KEY: z.string().optional(),
  MAILGUN_DOMAIN: z.string().optional(),
  MAILGUN_WEBHOOK_SIGNING_KEY: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;

function loadEnv(): Env {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error("❌ Invalid environment variables:");
    for (const issue of parsed.error.issues) {
      console.error(`  - ${issue.path.join(".")}: ${issue.message}`);
    }
    throw new Error("Invalid environment");
  }
  return parsed.data;
}

export const env = loadEnv();
