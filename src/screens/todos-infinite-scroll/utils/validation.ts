import { z } from 'zod';
import { TODO_VALIDATION } from '@/config/constants';

export const todoSchema = z.object({
	title: z
		.string({
			error: (issue) => (issue.input === undefined ? 'Title is required' : 'Title must be a string')
		})
		.min(1, { error: 'Title is required' })
		.min(TODO_VALIDATION.MIN_LENGTH, {
			error: `Title must be at least ${TODO_VALIDATION.MIN_LENGTH} characters`
		})
		.max(TODO_VALIDATION.MAX_LENGTH, {
			error: `Title must be less than ${TODO_VALIDATION.MAX_LENGTH} characters`
		})
		.trim()
});
