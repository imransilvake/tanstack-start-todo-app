import type { Todo } from '@/db/schema';

export interface PaginatedTodosResponse {
	items: Todo[];
	totalCount: number;
	nextPage?: number;
	hasMore: boolean;
}

export interface TodosHeaderProps {
	todos: Todo[];
	totalCount: number;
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

export interface TodosInfiniteScrollErrorProps {
	message?: string;
	onRetry: () => void;
}
