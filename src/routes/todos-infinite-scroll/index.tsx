import { CatchBoundary, ErrorComponent, createFileRoute } from '@tanstack/react-router';
import type { IPaginatedTodosResponse } from '@/screens/todos-infinite-scroll/types';
import TodosInfiniteScrollList from '@/screens/todos-infinite-scroll/components/TodosInfiniteScrollList';
import { getTodosPaginated } from '@/screens/todos-infinite-scroll/api/server-functions';
import { ROUTES } from '@/lib/routes';
import { todoKeys } from '@/lib/query-keys';

const TodosInfiniteScrollRoute = () => (
	<CatchBoundary getResetKey={() => 'reset'} onCatch={(error) => console.error(error)}>
		<div className="Todos">
			<TodosInfiniteScrollList />
		</div>
	</CatchBoundary>
);

export const Route = createFileRoute(`${ROUTES.TODOS.INFINITE_SCROLL}/`)({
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
