import { useEffect, useRef } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { getTodosPaginated } from '../api';
import TodosInfiniteScrollLoading from './TodosInfiniteScrollLoading';
import TodosInfiniteScrollEnd from './TodosInfiniteScrollEnd';
import type { PaginatedTodosResponse } from '../api/server-functions';
import type { TodosInfiniteScrollListProps } from '../types';
import type { Todo } from '@/types';
import { TodosEmpty, TodosHeader, TodosList } from '@/screens/todos/components';
import { PAGE_SIZE } from '@/lib/constants';

const TodosInfiniteScrollList = ({ initialData }: TodosInfiniteScrollListProps) => {
	const observerTarget = useRef<HTMLDivElement>(null);

	const {
		data,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		status,
	} = useInfiniteQuery({
		queryKey: ['todos'],
		queryFn: async ({ pageParam }: { pageParam: number }) => {
			return await getTodosPaginated({ data: { page: pageParam } });
		},
		initialPageParam: 0,
		getNextPageParam: (lastPage: PaginatedTodosResponse) => lastPage.nextPage,
		initialData: {
			pages: [
				{
					items: initialData,
					nextPage: initialData.length >= PAGE_SIZE ? 1 : undefined,
					hasMore: initialData.length >= PAGE_SIZE,
				},
			],
			pageParams: [0],
		},
	});

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
					fetchNextPage();
				}
			},
			{ threshold: 0.1, rootMargin: '100px' },
		);

		const currentTarget = observerTarget.current;
		if (currentTarget) {
			observer.observe(currentTarget);
		}

		return () => {
			if (currentTarget) {
				observer.unobserve(currentTarget);
			}
		};
	}, [fetchNextPage, hasNextPage, isFetchingNextPage]);

	const allTodos: Todo[] = data.pages
		.flatMap((page: PaginatedTodosResponse) => page.items)
		.filter(
			(todo: Todo, index: number, self: Todo[]) =>
				index === self.findIndex((t: Todo) => t.id === todo.id),
		);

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

