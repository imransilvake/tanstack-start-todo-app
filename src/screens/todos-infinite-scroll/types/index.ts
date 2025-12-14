import type { Todo } from '@/types';

export interface PaginatedTodosResponse {
	items: Todo[];
	nextPage?: number;
	hasMore: boolean;
}

export interface TodosInfiniteScrollListProps {
	initialData: Todo[];
}

export interface TodosInfiniteScrollObserverProps {
	isFetchingNextPage: boolean;
	hasNextPage: boolean;
	hasItems: boolean;
	onLoadMore: () => void;
}
