import { CatchBoundary, ErrorComponent, createFileRoute } from '@tanstack/react-router';
import { TodosInfiniteScrollList } from '@/screens/todos-infinite-scroll/components';
import { getTodosPaginated } from '@/screens/todos-infinite-scroll/api';
import { ROUTES } from '@/lib';

const TodosInfiniteScrollRoute = () => {
	return (
		<CatchBoundary getResetKey={() => 'reset'} onCatch={(error) => console.error(error)}>
			<div className="Todos">
				<TodosInfiniteScrollList />
			</div>
		</CatchBoundary>
	);
};

export const Route = createFileRoute(`${ROUTES.TODOS.INFINITE_SCROLL}/`)({
	component: TodosInfiniteScrollRoute,
	loader: async ({ context }) => {
		await context.queryClient.prefetchQuery({
			queryKey: ['todos', { page: 0 }],
			queryFn: () => getTodosPaginated({ data: { page: 0 } }),
		});
		return null;
	},
	errorComponent: ErrorComponent,
});
