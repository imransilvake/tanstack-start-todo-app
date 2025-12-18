import { useInfiniteQuery } from '@tanstack/react-query';
import { todosInfiniteQueryConfig } from '../config/query-config';
import TodosScrollObserver from './TodosScrollObserver';
import TodosError from './TodosError';
import TodosEmpty from './TodosEmpty';
import TodosHeader from './TodosHeader';
import TodosList from './TodosList';
import TodosLoading from './TodosLoading';

const TodosMain = () => {
	const { data, fetchNextPage, hasNextPage, isLoading, isFetchingNextPage, status, error, refetch } =
		useInfiniteQuery(todosInfiniteQueryConfig);
	const allTodos = data?.allTodos ?? [];

	if (isLoading) {
		return <TodosLoading />;
	} else if (status === 'error') {
		const errorMessage = error instanceof Error ? error.message : 'An error occurred';
		return <TodosError message={errorMessage} onRetry={refetch} />;
	} else if (allTodos.length === 0 && status === 'success') {
		return <TodosEmpty />;
	}
	return (
		<>
			<TodosHeader todos={allTodos} totalCount={data?.pages[0]?.totalCount ?? 0} />
			<TodosList todos={allTodos} />
			<TodosScrollObserver
				isFetchingNextPage={isFetchingNextPage}
				hasNextPage={hasNextPage}
				hasItems={allTodos.length > 0}
				onLoadMore={fetchNextPage}
			/>
		</>
	);
};

export default TodosMain;
