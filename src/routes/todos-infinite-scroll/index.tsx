import { CatchBoundary, ErrorComponent, createFileRoute } from '@tanstack/react-router';
import TodosMain from '@/screens/todos-infinite-scroll/components/TodosMain';
import { ROUTES } from '@/config/routes';
import { todosInfiniteQueryConfig } from '@/screens/todos-infinite-scroll/config/query-config';

const TodosInfiniteScrollRoute = () => (
	<CatchBoundary getResetKey={() => 'reset'} onCatch={(error) => console.error(error)}>
		<div className="Todos">
			<TodosMain />
		</div>
	</CatchBoundary>
);

export const Route = createFileRoute(`${ROUTES.TODOS.INDEX}/`)({
	component: TodosInfiniteScrollRoute,
	loader: async ({ context }) => {
		await context.queryClient.prefetchInfiniteQuery(todosInfiniteQueryConfig);
		return null;
	},
	errorComponent: ErrorComponent
});
