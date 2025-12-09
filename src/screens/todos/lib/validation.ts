import { z } from 'zod';
import { TODO_VALIDATION } from '@/lib/constants';

export const todoSchema = z.object({
	title: z
		.string({
			required_error: 'Title is required',
			invalid_type_error: 'Title must be a string',
		})
		.min(1, 'Title is required')
		.min(
			TODO_VALIDATION.MIN_LENGTH,
			`Title must be at least ${TODO_VALIDATION.MIN_LENGTH} characters`,
		)
		.max(
			TODO_VALIDATION.MAX_LENGTH,
			`Title must be less than ${TODO_VALIDATION.MAX_LENGTH} characters`,
		)
		.trim(),
});
