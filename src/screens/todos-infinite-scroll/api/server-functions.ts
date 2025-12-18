import { createServerFn } from '@tanstack/react-start';
import { count, desc, eq } from 'drizzle-orm';
import { isNotFound, notFound } from '@tanstack/react-router';
import { z } from 'zod';
import * as Sentry from '@sentry/tanstackstart-react';
import type { IPaginatedTodosResponse } from '@/screens/todos-infinite-scroll/types';
import type { ITodo } from '@/db/schema';
import { todos } from '@/db/schema';
import { todoSchema } from '@/screens/todos-infinite-scroll/utils/validation';
import { db } from '@/db';
import { PAGE_SIZE, TODO_ERROR_MESSAGES } from '@/config/constants';

export const getTodosPaginated = createServerFn({ method: 'GET' })
	.inputValidator(
		z.object({
			page: z.number().int().min(0, { error: 'Page must be 0 or greater' }),
			limit: z.number().int().min(1).max(100).optional()
		})
	)
	.handler(async ({ data }): Promise<IPaginatedTodosResponse> => {
		try {
			const { page, limit = PAGE_SIZE } = data;
			const offset = page * limit;

			const [totalCount] = await db.select({ count: count() }).from(todos);
			const todosList = await db.query.todos.findMany({
				orderBy: [desc(todos.createdAt)],
				limit: limit + 1,
				offset
			});
			const hasMore = todosList.length > limit;
			const items: ITodo[] = hasMore ? todosList.slice(0, limit) : todosList;

			return {
				items,
				totalCount: totalCount.count,
				nextPage: hasMore ? page + 1 : undefined,
				hasMore
			};
		} catch (err) {
			Sentry.captureException(err);
			if (err instanceof Error) throw err;
			throw new Error(TODO_ERROR_MESSAGES.FETCH_ALL_FAILED);
		}
	});

export const getTodo = createServerFn({ method: 'GET' })
	.inputValidator(z.object({ id: z.number() }))
	.handler(async ({ data: { id } }): Promise<ITodo> => {
		try {
			const todo = await db.query.todos.findFirst({
				where: eq(todos.id, id)
			});
			if (!todo) throw notFound();

			return todo;
		} catch (err) {
			if (isNotFound(err)) throw err;
			if (err instanceof Error) throw err;
			throw new Error(TODO_ERROR_MESSAGES.FETCH_FAILED);
		}
	});

export const createTodo = createServerFn({ method: 'POST' })
	.inputValidator(todoSchema)
	.handler(async ({ data }): Promise<ITodo> => {
		try {
			const [newTodo] = await db
				.insert(todos)
				.values({ ...data, isCompleted: false })
				.returning();

			return newTodo;
		} catch (err) {
			if (err instanceof Error) throw err;
			throw new Error(TODO_ERROR_MESSAGES.CREATE_FAILED);
		}
	});

export const updateTodo = createServerFn({ method: 'POST' })
	.inputValidator(todoSchema.extend({ id: z.number() }))
	.handler(async ({ data }): Promise<ITodo> => {
		try {
			const todo = await db.query.todos.findFirst({ where: eq(todos.id, data.id) });
			if (!todo) throw notFound();

			const [updatedTodo] = await db.update(todos).set({ title: data.title }).where(eq(todos.id, data.id)).returning();

			return updatedTodo;
		} catch (err) {
			if (isNotFound(err)) throw err;
			if (err instanceof Error) throw err;
			throw new Error(TODO_ERROR_MESSAGES.UPDATE_FAILED);
		}
	});

export const toggleTodo = createServerFn({ method: 'POST' })
	.inputValidator(z.object({ id: z.number() }))
	.handler(async ({ data: { id } }): Promise<ITodo> => {
		try {
			const todo = await db.query.todos.findFirst({ where: eq(todos.id, id) });
			if (!todo) throw notFound();

			const [updatedTodo] = await db.update(todos).set({ isCompleted: !todo.isCompleted }).where(eq(todos.id, id)).returning();

			return updatedTodo;
		} catch (err) {
			if (isNotFound(err)) throw err;
			if (err instanceof Error) throw err;
			throw new Error(TODO_ERROR_MESSAGES.TOGGLE_FAILED);
		}
	});
