import { useFetchTodosList } from '../hooks/useFetchTodosList';
import TodosInfiniteScrollObserver from './TodosInfiniteScrollObserver';
import TodosInfiniteScrollError from './TodosInfiniteScrollError';
import TodosEmpty from './TodosEmpty';
import TodosHeader from './TodosHeader';
import TodosList from './TodosList';

const TodosInfiniteScrollList = () => {
	const { data, fetchNextPage, hasNextPage, isLoading, isFetchingNextPage, status, error, refetch } = useFetchTodosList();
	const allTodos = data?.allTodos ?? [];

	if (isLoading) {
		return <>Loading...</>;
	} else if (status === 'error') {
		return <TodosInfiniteScrollError message={error.message} onRetry={refetch} />;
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
