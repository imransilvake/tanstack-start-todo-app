import { useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import TodosInfiniteScrollObserver from './TodosInfiniteScrollObserver';
import TodosInfiniteScrollError from './TodosInfiniteScrollError';
import type { ITodo } from '@/db/schema';
import { getTodosPaginated } from '@/screens/todos-infinite-scroll/api/server-functions';
import TodosEmpty from '@/screens/todos/components/TodosEmpty';
import TodosHeader from '@/screens/todos/components/TodosHeader';
import TodosList from '@/screens/todos/components/TodosList';
import { todoKeys } from '@/lib/query-keys';

const TodosInfiniteScrollList = () => {
	const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status, error, refetch } = useInfiniteQuery({
		queryKey: todoKeys.infinite(),
		queryFn: ({ pageParam = 0 }) => getTodosPaginated({ data: { page: pageParam } }),
		getNextPageParam: (lastPage) => lastPage.nextPage,
		initialPageParam: 0
	});

	const pages = data?.pages;
	const allTodos = useMemo(() => {
		if (!pages) return [];
		const map = new Map<number, ITodo>();
		pages.flatMap((p) => p.items).forEach((t) => map.set(t.id, t));
		return [...map.values()];
	}, [pages]);

	if (status === 'error') {
		return <TodosInfiniteScrollError message={error.message} onRetry={refetch} />;
	} else if (allTodos.length === 0 && status === 'success') {
		return <TodosEmpty />;
	}
	return (
		<>
			<TodosHeader todos={allTodos} totalCount={data?.pages[0].totalCount ?? 0} />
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
