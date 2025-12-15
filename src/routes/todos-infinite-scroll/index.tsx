import { CatchBoundary, ErrorComponent, createFileRoute } from '@tanstack/react-router';
import type { IPaginatedTodosResponse } from '@/screens/todos-infinite-scroll/types';
import TodosInfiniteScrollList from '@/screens/todos-infinite-scroll/components/TodosInfiniteScrollList';
import { getTodosPaginated } from '@/screens/todos-infinite-scroll/api/server-functions';
import { ROUTES } from '@/config/routes';
import { todoKeys } from '@/config/query-keys';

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
		await context.queryClient.prefetchInfiniteQuery({
			queryKey: todoKeys.infinite(),
			queryFn: ({ pageParam = 0 }) => getTodosPaginated({ data: { page: pageParam } }),
			getNextPageParam: (lastPage: IPaginatedTodosResponse) => lastPage.nextPage,
			initialPageParam: 0
		});
		return null;
	},
	errorComponent: ErrorComponent
});
