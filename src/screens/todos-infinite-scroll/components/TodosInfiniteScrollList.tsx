import { useEffect, useRef } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import TodosInfiniteScrollLoading from './TodosInfiniteScrollLoading';
import TodosInfiniteScrollEnd from './TodosInfiniteScrollEnd';
import type { PaginatedTodosResponse } from '@/screens/todos-infinite-scroll/types';
import type { Todo } from '@/types';
import { getTodosPaginated } from '@/screens/todos-infinite-scroll/api';
import { TodosEmpty, TodosHeader, TodosList } from '@/screens/todos/components';

const TodosInfiniteScrollList = () => {
	const observerTarget = useRef<HTMLDivElement>(null);

	const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } = useInfiniteQuery({
		queryKey: ['todos'],
		queryFn: ({ pageParam = 0 }) => getTodosPaginated({ data: { page: pageParam } }),
		getNextPageParam: (lastPage) => lastPage.nextPage,
		initialPageParam: 0,
	});

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting && hasNextPage && !isFetchingNextPage) {
					fetchNextPage();
				}
			},
			{ threshold: 0.1, rootMargin: '100px' },
		);

		const currentTarget = observerTarget.current;
		currentTarget && observer.observe(currentTarget);

		return () => {
			currentTarget && observer.unobserve(currentTarget);
		};
	}, [fetchNextPage, hasNextPage, isFetchingNextPage]);

	const allTodos: Todo[] =
		data?.pages
			.flatMap((page: PaginatedTodosResponse) => page.items)
			.filter((todo: Todo, index: number, self: Todo[]) => index === self.findIndex((t: Todo) => t.id === todo.id)) ?? [];

	return (
		<>
			{allTodos.length === 0 && status === 'success' && <TodosEmpty />}
			{allTodos.length !== 0 && <TodosHeader todos={allTodos} />}
			{allTodos.length !== 0 && <TodosList todos={allTodos} />}
			<div ref={observerTarget} className="py-8">
				{isFetchingNextPage && <TodosInfiniteScrollLoading />}
				{!hasNextPage && allTodos.length > 0 && <TodosInfiniteScrollEnd />}
			</div>
		</>
	);
};
export default TodosInfiniteScrollList;
