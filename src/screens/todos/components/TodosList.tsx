import { useState } from 'react';
import TodoListItem from './TodoListItem';
import type { Todo } from '@/db/schema';
import type { TodosListProps } from '@/screens/todos/types';
import { useToggleTodoMutation } from '@/screens/todos/hooks/useToggleTodoMutation';
import { TODO_ERROR_MESSAGES } from '@/lib/constants';
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/atoms/table';

const TodosList = ({ todos }: TodosListProps) => {
	const toggleTodoMutation = useToggleTodoMutation();
	const [error, setError] = useState<string | null>(null);

	const handleToggle = (todo: Todo): void => {
		if (typeof todo.id !== 'number' || todo.id <= 0) {
			setError(TODO_ERROR_MESSAGES.TOGGLE_FAILED);
			return;
		}

		setError(null);
		toggleTodoMutation.mutate(todo.id);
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
						<TodoListItem key={todo.id} todo={todo} onToggle={handleToggle} />
					))}
				</TableBody>
			</Table>
		</div>
	);
};

export default TodosList;
