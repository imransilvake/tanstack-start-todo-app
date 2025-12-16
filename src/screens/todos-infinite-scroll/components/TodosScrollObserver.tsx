import { useEffect, useRef } from 'react';
import TodosLoading from './TodosLoading';
import TodosScrollEnd from './TodosScrollEnd';
import type { ITodosScrollObserverProps } from '@/screens/todos-infinite-scroll/types';

const TodosScrollObserver = ({ isFetchingNextPage, hasNextPage, hasItems, onLoadMore }: ITodosScrollObserverProps) => {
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
			{isFetchingNextPage && <TodosLoading />}
			{!hasNextPage && hasItems && <TodosScrollEnd />}
		</div>
	);
};

export default TodosScrollObserver;
