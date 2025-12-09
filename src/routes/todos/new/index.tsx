import { createFileRoute } from '@tanstack/react-router';
import { AddTodo } from '@/screens';
import { ROUTES } from '@/lib';

const NewTodoRoute = () => {
	return (
		<div className="container mx-auto max-w-2xl p-8">
			<AddTodo />
		</div>
	);
};

export const Route = createFileRoute(`${ROUTES.TODOS.NEW}/`)({
	component: NewTodoRoute,
});
