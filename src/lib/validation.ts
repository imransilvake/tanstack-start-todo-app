import { z } from 'zod';

export const routeParamsSchema = z.object({
	id: z
		.string()
		.regex(/^\d+$/, 'ID must be a valid number')
		.transform((val) => Number.parseInt(val, 10)),
});
