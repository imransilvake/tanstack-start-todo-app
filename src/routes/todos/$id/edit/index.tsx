import { createFileRoute } from '@tanstack/react-router';
import { EditTodo, getTodo } from '@/screens/todos';
import { ROUTES, routeParamsSchema } from '@/lib';

const EditTodoRoute = () => {
	const todo = Route.useLoaderData();
	return <EditTodo todo={todo} />;
};

export const Route = createFileRoute(`${ROUTES.TODOS.EDIT}/`)({
	component: EditTodoRoute,
	loader: ({ params }) => {
		const validatedParams = routeParamsSchema.parse({ id: params.id });
		return getTodo({ data: { id: validatedParams.id } });
	}
});
