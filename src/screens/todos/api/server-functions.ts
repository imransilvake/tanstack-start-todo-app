import { createServerFn } from '@tanstack/react-start';
import { desc, eq } from 'drizzle-orm';
import { notFound } from '@tanstack/react-router';
import { z } from 'zod';
import type { Todo } from '@/types';
import { todos } from '@/db/schema';
import { todoSchema } from '@/screens/todos/lib/validation';
import { db } from '@/db';
import { TODO_ERROR_MESSAGES } from '@/lib/constants';

export const getTodo = createServerFn({ method: 'GET' })
	.inputValidator(z.object({ id: z.number() }))
	.handler(async ({ data: { id } }): Promise<Todo> => {
		try {
			const todo = await db.query.todos.findFirst({
				where: eq(todos.id, id),
			});
			if (!todo) throw notFound();

			return todo;
		} catch (err) {
			if (err === notFound()) throw err;
			if (err instanceof Error) throw err;
			throw new Error(TODO_ERROR_MESSAGES.FETCH_FAILED);
		}
	});

export const getTodos = createServerFn({ method: 'GET' }).handler(
	async (): Promise<Todo[]> => {
		try {
			const todosList = await db.query.todos.findMany({
				orderBy: [desc(todos.createdAt)],
			});
			return todosList;
		} catch (err) {
			if (err instanceof Error) throw err;
			throw new Error(TODO_ERROR_MESSAGES.FETCH_ALL_FAILED);
		}
	},
);

export const createTodo = createServerFn({ method: 'POST' })
	.inputValidator(todoSchema)
	.handler(async ({ data }): Promise<Todo> => {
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
	.handler(async ({ data }): Promise<Todo> => {
		try {
			const todo = await db.query.todos.findFirst({
				where: eq(todos.id, data.id),
			});
			if (!todo) throw notFound();

			const [updatedTodo] = await db
				.update(todos)
				.set({ title: data.title })
				.where(eq(todos.id, data.id))
				.returning();

			if (!updatedTodo) throw notFound();

			return updatedTodo;
		} catch (err) {
			if (err === notFound()) throw err;
			if (err instanceof Error) throw err;
			throw new Error(TODO_ERROR_MESSAGES.UPDATE_FAILED);
		}
	});

export const toggleTodo = createServerFn({ method: 'POST' })
	.inputValidator(z.object({ id: z.number() }))
	.handler(async ({ data: { id } }): Promise<Todo> => {
		try {
			const todo = await db.query.todos.findFirst({
				where: eq(todos.id, id),
			});
			if (!todo) throw notFound();

			const [updatedTodo] = await db
				.update(todos)
				.set({ isCompleted: !todo.isCompleted })
				.where(eq(todos.id, id))
				.returning();

			return updatedTodo;
		} catch (err) {
			if (err === notFound()) throw err;
			if (err instanceof Error) throw err;
			throw new Error(TODO_ERROR_MESSAGES.TOGGLE_FAILED);
		}
	});
