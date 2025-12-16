import { CatchBoundary, ErrorComponent, createFileRoute } from '@tanstack/react-router';
import TodosInfiniteScrollList from '@/screens/todos-infinite-scroll/components/TodosInfiniteScrollList';
import { ROUTES } from '@/config/routes';
import { todosInfiniteQueryConfig } from '@/screens/todos-infinite-scroll/config/query-config';

const TodosInfiniteScrollRoute = () => (
	<CatchBoundary getResetKey={() => 'reset'} onCatch={(error) => console.error(error)}>
		<div className="Todos">
			<TodosInfiniteScrollList />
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
