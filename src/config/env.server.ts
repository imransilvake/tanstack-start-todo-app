import { z } from 'zod';

/**
 * Runs in Node.js on the server
 * Can access ANY environment variable via process.env
 * Variables WITHOUT the VITE_ prefix
 * Never exposed to the browser
 *
 * (use process.env)
 */

const serverEnvSchema = z.object({
	BASE_URL: z.url({ message: 'BASE_URL must be a valid URL.' }),
	SENTRY_DSN: z.url().optional()
});

export type IEnvironmentServer = z.infer<typeof serverEnvSchema>;
export const environmentServer = serverEnvSchema.parse(process.env);
