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
	VITE_PUBLIC_API_KEY: z.string().min(1, { message: 'VITE_PUBLIC_API_KEY is required.' })
});

export type IEnvironmentClient = z.infer<typeof clientEnvSchema>;
export const environmentClient = clientEnvSchema.parse(import.meta.env);
