import TodosInfiniteScrollObserver from './TodosInfiniteScrollObserver';
import TodosInfiniteScrollError from './TodosInfiniteScrollError';
import TodosEmpty from './TodosEmpty';
import TodosHeader from './TodosHeader';
import TodosList from './TodosList';
import TodosInfiniteScrollLoading from './TodosInfiniteScrollLoading';
import { useFetchTodosList } from '@/screens/todos-infinite-scroll/hooks/useFetchTodosList';

const TodosInfiniteScrollList = () => {
	const { data, fetchNextPage, hasNextPage, isLoading, isFetchingNextPage, status, error, refetch } = useFetchTodosList();
	const allTodos = data?.allTodos ?? [];

	if (isLoading) {
		return <TodosInfiniteScrollLoading />;
	} else if (status === 'error') {
		const errorMessage = error instanceof Error ? error.message : 'An error occurred';
		return <TodosInfiniteScrollError message={errorMessage} onRetry={refetch} />;
	} else if (allTodos.length === 0 && status === 'success') {
		return <TodosEmpty />;
	}
	return (
		<>
			<TodosHeader todos={allTodos} totalCount={data?.pages[0]?.totalCount ?? 0} />
			<TodosList todos={allTodos} />
			<TodosInfiniteScrollObserver
				isFetchingNextPage={isFetchingNextPage}
				hasNextPage={hasNextPage}
				hasItems={allTodos.length > 0}
				onLoadMore={fetchNextPage}
			/>
		</>
	);
};

export default TodosInfiniteScrollList;
