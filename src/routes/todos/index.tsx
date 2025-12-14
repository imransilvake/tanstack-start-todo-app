import { CatchBoundary, ErrorComponent, createFileRoute } from '@tanstack/react-router';
import { getTodos } from '@/screens/todos/api/server-functions';
import TodosEmpty from '@/screens/todos/components/TodosEmpty';
import TodosHeader from '@/screens/todos/components/TodosHeader';
import TodosList from '@/screens/todos/components/TodosList';
import { ROUTES } from '@/lib/routes';

const TodosRoute = () => {
	const todos = Route.useLoaderData();

	return (
		<CatchBoundary getResetKey={() => 'reset'} onCatch={(error) => console.error(error)}>
			<div className="Todos">
				{todos.length === 0 && <TodosEmpty />}
				{todos.length !== 0 && <TodosHeader todos={todos} totalCount={todos.length} />}
				{todos.length !== 0 && <TodosList todos={todos} />}
			</div>
		</CatchBoundary>
	);
};

export const Route = createFileRoute(`${ROUTES.TODOS.INDEX}/`)({
	component: TodosRoute,
	loader: () => getTodos(),
	errorComponent: ErrorComponent
});
