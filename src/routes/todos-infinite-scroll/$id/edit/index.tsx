import { createFileRoute } from '@tanstack/react-router';
import EditTodo from '@/screens/todos-infinite-scroll/components/EditTodo';
import { getTodo } from '@/screens/todos-infinite-scroll/api/server-functions';
import { ROUTES } from '@/lib/routes';
import { routeParamsSchema } from '@/lib/validation';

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
