import { memo } from 'react';
import { Link } from '@tanstack/react-router';
import { EditIcon } from 'lucide-react';
import type { ITodoListItemProps } from '@/screens/todos-infinite-scroll/types';
import { ROUTES } from '@/config/routes';
import { dateFormat3 } from '@/utils/date';
import { TableCell, TableRow } from '@/atoms/Table';
import { Button } from '@/atoms/Button';
import { Checkbox } from '@/atoms/Checkbox';

const TodoListItem = ({ todo, onToggle }: ITodoListItemProps) => {
	const isCompleted = todo.isCompleted;
	const ariaLabel = `Mark "${todo.title}" as ${isCompleted ? 'incomplete' : 'complete'}`;

	return (
		<TableRow key={todo.id}>
			<TableCell>
				<Checkbox checked={isCompleted} onCheckedChange={() => onToggle(todo)} aria-label={ariaLabel} />
			</TableCell>
			<TableCell className={isCompleted ? 'line-through' : ''}>{todo.title}</TableCell>
			<TableCell>{dateFormat3(todo.createdAt)}</TableCell>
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

export default memo(TodoListItem);
