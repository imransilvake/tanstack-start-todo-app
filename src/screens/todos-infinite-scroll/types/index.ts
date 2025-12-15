import type { ITodo } from '@/db/schema';

export interface IPaginatedTodosResponse {
	items: ITodo[];
	totalCount: number;
	nextPage?: number;
	hasMore: boolean;
}

export interface ITodosHeaderProps {
	todos: ITodo[];
	totalCount: number;
}

export interface ITodosInfiniteScrollObserverProps {
	isFetchingNextPage: boolean;
	hasNextPage: boolean;
	hasItems: boolean;
	onLoadMore: () => void;
}

export interface ITodosInfiniteScrollErrorProps {
	message?: string;
	onRetry: () => void;
}
