import { createServerFn } from '@tanstack/react-start';
import { count, desc } from 'drizzle-orm';
import { z } from 'zod';
import type { PaginatedTodosResponse } from '@/screens/todos-infinite-scroll/types';
import type { Todo } from '@/types';
import { todos } from '@/db/schema';
import { db } from '@/db';
import { PAGE_SIZE, TODO_ERROR_MESSAGES } from '@/lib/constants';

export const getTodosPaginated = createServerFn({ method: 'GET' })
	.inputValidator(
		z.object({
			page: z.number().int().min(0, { error: 'Page must be 0 or greater' }),
			limit: z.number().int().min(1).max(100).optional()
		})
	)
	.handler(async ({ data }): Promise<PaginatedTodosResponse> => {
		try {
			const { page, limit = PAGE_SIZE } = data;
			const offset = page * limit;

			if (page < 0) {
				throw new Error('Page must be 0 or greater');
			}
			if (limit <= 0 || limit > 100) {
				throw new Error('Limit must be between 1 and 100');
			}
			if (offset < 0) {
				throw new Error('Invalid offset calculated');
			}

			const [totalCount] = await db.select({ count: count() }).from(todos);
			const todosList = await db.query.todos.findMany({
				orderBy: [desc(todos.createdAt)],
				limit: limit + 1,
				offset
			});
			const hasMore = todosList.length > limit;
			const items: Todo[] = hasMore ? todosList.slice(0, limit) : todosList;

			return {
				items,
				totalCount: totalCount.count,
				nextPage: hasMore ? page + 1 : undefined,
				hasMore
			};
		} catch (err) {
			console.error('Failed to fetch todos:', err);
			if (err instanceof Error) throw err;
			throw new Error(TODO_ERROR_MESSAGES.FETCH_ALL_FAILED);
		}
	});
