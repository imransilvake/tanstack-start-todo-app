import { ErrorComponent, createFileRoute } from '@tanstack/react-router';
import EditTodo from '@/screens/todos-infinite-scroll/components/EditTodo';
import { getTodo } from '@/screens/todos-infinite-scroll/api/server-functions';
import { ROUTES } from '@/config/routes';
import { routeParamsSchema } from '@/config/validation';

const EditTodoRoute = () => {
	const todo = Route.useLoaderData();
	return <EditTodo todo={todo} />;
};

export const Route = createFileRoute(`${ROUTES.TODOS.EDIT}/`)({
	component: EditTodoRoute,
	loader: ({ params }) => {
		const validatedParams = routeParamsSchema.parse({ id: params.id });
		return getTodo({ data: { id: validatedParams.id } });
	},
	errorComponent: ErrorComponent
});
