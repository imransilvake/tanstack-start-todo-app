import { useInfiniteQuery } from '@tanstack/react-query';
import TodosInfiniteScrollObserver from './TodosInfiniteScrollObserver';
import type { PaginatedTodosResponse } from '@/screens/todos-infinite-scroll/types';
import type { Todo } from '@/db/schema';
import { getTodosPaginated } from '@/screens/todos-infinite-scroll/api/server-functions';
import TodosEmpty from '@/screens/todos/components/TodosEmpty';
import TodosHeader from '@/screens/todos/components/TodosHeader';
import TodosList from '@/screens/todos/components/TodosList';

const TodosInfiniteScrollList = () => {
	const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status, error } = useInfiniteQuery({
		queryKey: ['todos', 'infinite'],
		queryFn: ({ pageParam = 0 }) => getTodosPaginated({ data: { page: pageParam } }),
		getNextPageParam: (lastPage) => lastPage.nextPage,
		initialPageParam: 0
	});

	if (error) {
		console.error('Infinite query error:', error);
	}

	const allTodos: Todo[] =
		data?.pages
			.flatMap((page: PaginatedTodosResponse) => page.items)
			.filter((todo: Todo, index: number, self: Todo[]) => index === self.findIndex((t: Todo) => t.id === todo.id)) ?? [];

	return (
		<>
			{allTodos.length === 0 && status === 'success' && <TodosEmpty />}
			{allTodos.length !== 0 && <TodosHeader todos={allTodos} totalCount={data?.pages[0].totalCount ?? 0} />}
			{allTodos.length !== 0 && <TodosList todos={allTodos} />}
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
