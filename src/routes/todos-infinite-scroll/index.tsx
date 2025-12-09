import {
  CatchBoundary,
  ErrorComponent,
  createFileRoute,
} from '@tanstack/react-router';
import { TodosInfiniteScrollList } from '@/screens/todos-infinite-scroll/components';
import { getTodosPaginated } from '@/screens/todos-infinite-scroll/api';
import { ROUTES } from '@/lib';

const TodosInfiniteScrollRoute = () => {
	const initialData = Route.useLoaderData();

	return (
		<CatchBoundary
			getResetKey={() => 'reset'}
			onCatch={(error) => console.error(error)}
		>
			<div className="container mx-auto max-w-2xl p-8">
				<TodosInfiniteScrollList initialData={initialData} />
			</div>
		</CatchBoundary>
	);
};

export const Route = createFileRoute(`${ROUTES.TODOS.INFINITE_SCROLL}/`)({
	component: TodosInfiniteScrollRoute,
	loader: async () => {
		const result = await getTodosPaginated({ data: { page: 0 } });
		return result.items;
	},
	errorComponent: ErrorComponent,
});
