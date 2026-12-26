import { z } from 'zod';

/**
 * Zod schema validating all required runtime environment variables.
 */
export const EnvSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  DATABASE_PATH: z.string().min(1).default('./data/hamza.db'),
  UPLOADS_DIR: z.string().min(1).default('./data/uploads'),
  CACHE_DIR: z.string().min(1).default('./data/cache'),
  ADMIN_USERNAME: z.string().min(1),
  ADMIN_PASSWORD: z.string().min(1),
  SESSION_SECRET: z
    .string()
    .min(32, 'SESSION_SECRET must be at least 32 characters long'),
  YOUTUBE_CHANNEL_ID: z.string().min(1),
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
});

/** Validated runtime environment shape. */
export type Env = z.infer<typeof EnvSchema>;

let cachedEnv: Env | null = null;

/**
 * Lazily parses and returns validated runtime environment variables.
 * Throws a detailed ZodError if required variables are missing or invalid.
 */
export function getEnv(): Env {
  if (cachedEnv) {
    return cachedEnv;
  }

  const parsed = EnvSchema.safeParse({
    NODE_ENV: process.env.NODE_ENV,
    DATABASE_PATH: process.env.DATABASE_PATH,
    UPLOADS_DIR: process.env.UPLOADS_DIR,
    CACHE_DIR: process.env.CACHE_DIR,
    ADMIN_USERNAME: process.env.ADMIN_USERNAME,
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
    SESSION_SECRET: process.env.SESSION_SECRET,
    YOUTUBE_CHANNEL_ID: process.env.YOUTUBE_CHANNEL_ID,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  });

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment configuration: ${details}`);
  }

  cachedEnv = parsed.data;
  return cachedEnv;
}

/**
 * Resets the cached environment object. Intended for unit tests.
 */
export function resetEnvCache(): void {
  cachedEnv = null;
}
