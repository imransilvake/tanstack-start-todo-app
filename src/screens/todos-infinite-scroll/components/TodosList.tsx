import { useCallback } from 'react';
import TodoListItem from './TodoListItem';
import type { ITodo } from '@/db/schema';
import type { ITodosListProps } from '@/screens/todos-infinite-scroll/types';
import { useToggleTodoMutation } from '@/screens/todos-infinite-scroll/hooks/useToggleTodoMutation';
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/atoms/Table';

const TodosList = ({ todos }: ITodosListProps) => {
	const toggleTodoMutation = useToggleTodoMutation();

	const handleToggle = useCallback(
		(todo: ITodo): void => {
			toggleTodoMutation.mutate(todo.id);
		},
		[toggleTodoMutation]
	);

	return (
		<div className="space-y-4">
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
