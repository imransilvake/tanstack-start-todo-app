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
	DATABASE_URL: z.url({ message: 'DATABASE_URL must be a valid URL.' })
});

export type IEnvironmentServer = z.infer<typeof serverEnvSchema>;
export const environmentServer = serverEnvSchema.parse(process.env);
