import { z } from 'zod';

/**
 * Runs in the browser
 * Can ONLY access variables with VITE_ prefix via import.meta.env
 * Variables ARE bundled into JavaScript that users can see
 * Think of these as PUBLIC - anyone can read them in browser DevTools
 *
 * (use import.meta.env)
 */

const clientEnvSchema = z.object({
	// BASE_URL: z.url({ message: 'BASE_URL must be a valid URL.' })
});

export type IEnvironmentClient = z.infer<typeof clientEnvSchema>;
export const environmentClient = clientEnvSchema.parse(import.meta.env);
