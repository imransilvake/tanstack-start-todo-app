import { Link } from '@tanstack/react-router';
import { EditIcon } from 'lucide-react';
import type { ITodoListItemProps } from '@/screens/todos-infinite-scroll/types';
import { ROUTES } from '@/lib/routes';
import { formatTodoDate } from '@/lib/date';
import { TableCell, TableRow } from '@/components/atoms/Table';
import { Button } from '@/components/atoms/Button';
import { Checkbox } from '@/components/atoms/Checkbox';

const TodoListItem = ({ todo, onToggle }: ITodoListItemProps) => {
	const isCompleted = todo.isCompleted;
	const ariaLabel = `Mark "${todo.title}" as ${isCompleted ? 'incomplete' : 'complete'}`;

	return (
		<TableRow key={todo.id}>
			<TableCell>
				<Checkbox checked={isCompleted} onCheckedChange={() => onToggle(todo)} aria-label={ariaLabel} />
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
