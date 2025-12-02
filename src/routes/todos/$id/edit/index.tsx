import { createFileRoute } from '@tanstack/react-router';
import { EditTodo, getTodo } from '@/screens';

const EditTodoRoute = () => {
	const todo = Route.useLoaderData();
	return (
		<div className="container mx-auto max-w-2xl p-8">
			<EditTodo todo={todo} />
		</div>
	);
};

export const Route = createFileRoute('/todos/$id/edit/')({
	component: EditTodoRoute,
	loader: ({ params }) => getTodo({ data: { id: Number(params.id) } }),
});
