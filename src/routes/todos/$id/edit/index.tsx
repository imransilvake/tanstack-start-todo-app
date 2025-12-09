import { createFileRoute } from '@tanstack/react-router';
import { EditTodo, getTodo } from '@/screens';
import { ROUTES } from '@/lib';

const EditTodoRoute = () => {
	const todo = Route.useLoaderData();
	return (
		<div className="container mx-auto max-w-2xl p-8">
			<EditTodo todo={todo} />
		</div>
	);
};

export const Route = createFileRoute(`${ROUTES.TODOS.EDIT}/`)({
	component: EditTodoRoute,
	loader: ({ params }) => getTodo({ data: { id: Number(params.id) } }),
});
