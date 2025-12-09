import { Link } from '@tanstack/react-router';
import { EditIcon } from 'lucide-react';
import type { TodoListItemProps } from '@/screens/todos/types';
import { ROUTES } from '@/lib';
import { formatTodoDate } from '@/lib/date';
import { TableCell, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

const TodoListItem = ({ todo, onToggle, isToggling }: TodoListItemProps) => {
	const isCompleted = todo.isCompleted;
	const ariaLabel = `Mark "${todo.title}" as ${isCompleted ? 'incomplete' : 'complete'}`;

	return (
		<TableRow key={todo.id}>
			<TableCell>
				<Checkbox
					checked={isCompleted}
					onCheckedChange={() => onToggle(todo)}
					disabled={isToggling}
					aria-label={ariaLabel}
				/>
			</TableCell>
			<TableCell className={isCompleted ? 'line-through' : ''}>{todo.title}</TableCell>
			<TableCell>{formatTodoDate(todo.createdAt)}</TableCell>
			<TableCell>
				<Button variant="ghost" size="icon-sm" asChild>
					<Link to={ROUTES.TODOS.EDIT} params={{ id: String(todo.id) }}>
						<EditIcon />
					</Link>
				</Button>
			</TableCell>
		</TableRow>
	);
};
export default TodoListItem;
