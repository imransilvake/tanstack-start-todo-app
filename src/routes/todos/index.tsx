import {
	CatchBoundary,
	ErrorComponent,
	createFileRoute,
} from '@tanstack/react-router';
import { TodosEmpty, TodosHeader, TodosList, getTodos } from '@/screens';
import { ROUTES } from '@/lib';

const TodosRoute = () => {
	const todos = Route.useLoaderData();

	return (
		<CatchBoundary
			getResetKey={() => 'reset'}
			onCatch={(error) => console.error(error)}
		>
			<div className="container mx-auto max-w-2xl p-8">
				{todos.length === 0 && <TodosEmpty />}
				{todos.length !== 0 && <TodosHeader todos={todos} />}
				{todos.length !== 0 && <TodosList todos={todos} />}
			</div>
		</CatchBoundary>
	);
};

export const Route = createFileRoute(`${ROUTES.TODOS.INDEX}/`)({
	component: TodosRoute,
	loader: () => getTodos(),
	errorComponent: ErrorComponent,
});
