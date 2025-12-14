import TodoListItem from './TodoListItem';
import type { Todo } from '@/db/schema';
import type { TodosListProps } from '@/screens/todos/types';
import { useToggleTodoMutation } from '@/screens/todos/hooks/useToggleTodoMutation';
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/atoms/Table';

const TodosList = ({ todos }: TodosListProps) => {
	const toggleTodoMutation = useToggleTodoMutation();

	const handleToggle = (todo: Todo): void => {
		toggleTodoMutation.mutate(todo.id);
	};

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
