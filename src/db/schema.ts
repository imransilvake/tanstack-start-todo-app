import { boolean, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';
import type { InferSelectModel } from 'drizzle-orm';

export const todos = pgTable('todos', {
	id: serial('id').primaryKey(),
	createdAt: timestamp('created_at', { mode: 'string' }).notNull().defaultNow(),
	title: text('title').notNull(),
	isCompleted: boolean('is_completed').default(false).notNull()
});

export type ITodo = InferSelectModel<typeof todos>;
