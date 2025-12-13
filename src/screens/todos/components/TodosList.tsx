import { useRouter } from '@tanstack/react-router';
import { useState, useTransition } from 'react';
import TodoListItem from './TodoListItem';
import type { Todo } from '@/types';
import type { TodosListProps } from '@/screens/todos/types';
import { useToggleTodoMutation } from '@/screens/todos/hooks';
import { TODO_ERROR_MESSAGES } from '@/lib/constants';
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/atoms/table';

const TodosList = ({ todos }: TodosListProps) => {
	const router = useRouter();
	const toggleTodoMutation = useToggleTodoMutation();
	const [, startTransition] = useTransition();
	const [togglingIds, setTogglingIds] = useState<Set<number>>(new Set());
	const [error, setError] = useState<string | null>(null);

	const handleToggle = (todo: Todo): void => {
		if (typeof todo.id !== 'number' || todo.id <= 0) {
			setError(TODO_ERROR_MESSAGES.TOGGLE_FAILED);
			return;
		}

		setError(null);
		setTogglingIds((prev) => new Set(prev).add(todo.id));

		startTransition(() => {
			toggleTodoMutation.mutate(todo.id, {
				onSuccess: () => {
					router.invalidate();
					setTogglingIds((prev) => {
						const next = new Set(prev);
						next.delete(todo.id);
						return next;
					});
				},
				onError: (err) => {
					const errorMessage = err instanceof Error ? err.message : TODO_ERROR_MESSAGES.TOGGLE_FAILED;
					setError(errorMessage);
					console.error('Failed to toggle todo:', err);
					setTogglingIds((prev) => {
						const next = new Set(prev);
						next.delete(todo.id);
						return next;
					});
				},
			});
		});
	};

	return (
		<div className="space-y-4">
			{error && <div className="p-4 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">{error}</div>}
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
						<TodoListItem key={todo.id} todo={todo} onToggle={handleToggle} isToggling={togglingIds.has(todo.id)} />
					))}
				</TableBody>
			</Table>
		</div>
	);
};
export default TodosList;
