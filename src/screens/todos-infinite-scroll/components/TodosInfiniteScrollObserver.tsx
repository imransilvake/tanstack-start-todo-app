import { useEffect, useRef } from 'react';
import TodosInfiniteScrollLoading from './TodosInfiniteScrollLoading';
import TodosInfiniteScrollEnd from './TodosInfiniteScrollEnd';
import type { ITodosInfiniteScrollObserverProps } from '@/screens/todos-infinite-scroll/types';

const TodosInfiniteScrollObserver = ({ isFetchingNextPage, hasNextPage, hasItems, onLoadMore }: ITodosInfiniteScrollObserverProps) => {
	const observerTarget = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting && hasNextPage && !isFetchingNextPage) {
					onLoadMore();
				}
			},
			{ threshold: 0.1, rootMargin: '100px' }
		);

		const currentTarget = observerTarget.current;
		currentTarget && observer.observe(currentTarget);

		return () => {
			currentTarget && observer.unobserve(currentTarget);
		};
	}, [onLoadMore, hasNextPage, isFetchingNextPage]);

	return (
		<div ref={observerTarget} className="py-8">
			{isFetchingNextPage && <TodosInfiniteScrollLoading />}
			{!hasNextPage && hasItems && <TodosInfiniteScrollEnd />}
		</div>
	);
};

export default TodosInfiniteScrollObserver;
