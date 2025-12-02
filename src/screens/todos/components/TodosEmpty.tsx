import { ListTodo, PlusIcon } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { ROUTES } from '@/lib';
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from '@/components/ui/empty';
import { Button } from '@/components/ui/button';

const TodosEmpty = () => {
	return (
		<Empty className="Todos-Empty border border-dashed">
			<EmptyHeader>
				<EmptyMedia variant="icon">
					<ListTodo />
				</EmptyMedia>
				<EmptyTitle>No todos found</EmptyTitle>
				<EmptyDescription>
					Create a new todo to get started.
				</EmptyDescription>
			</EmptyHeader>
			<EmptyContent>
				<Button asChild>
					<Link to={ROUTES.TODOS.NEW}>
						<PlusIcon />
						Create Todo
					</Link>
				</Button>
			</EmptyContent>
		</Empty>
	);
};
export default TodosEmpty;
