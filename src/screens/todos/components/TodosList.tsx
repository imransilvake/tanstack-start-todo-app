import { useRouter } from '@tanstack/react-router';
import { useState, useTransition } from 'react';
import { toggleTodo } from '../api';
import TodoListItem from './TodoListItem';
import type { Todo } from '@/types';
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';

const TodosList = ({ todos }: { todos: Todo[] }) => {
	const router = useRouter();
	const [, startTransition] = useTransition();
	const [togglingIds, setTogglingIds] = useState<Set<number>>(new Set());

	const handleToggle = (todo: Todo) => {
		setTogglingIds((prev) => new Set(prev).add(todo.id));

		startTransition(async () => {
			try {
				const payload = { id: todo.id, isCompleted: todo.isCompleted };
				await toggleTodo({ data: payload });
				router.invalidate();
			} catch (error) {
				console.error('Failed to toggle todo:', error);
			} finally {
				setTogglingIds((prev) => {
					const next = new Set(prev);
					next.delete(todo.id);
					return next;
				});
			}
		});
	};

	return (
		<Table className="Todos-List">
			<TableHeader>
				<TableRow>
					<TableHead>Completed</TableHead>
					<TableHead>Title</TableHead>
					<TableHead>Created At</TableHead>
					<TableHead>Actions</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{todos.map((todo) => (
					<TodoListItem
						key={todo.id}
						todo={todo}
						onToggle={handleToggle}
						isToggling={togglingIds.has(todo.id)}
					/>
				))}
			</TableBody>
		</Table>
	);
};
export default TodosList;
