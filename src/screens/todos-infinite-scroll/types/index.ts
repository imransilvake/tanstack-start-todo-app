import type { InfiniteData } from '@tanstack/react-query';
import type { ITodo } from '@/db/schema';

export interface ITodosHeaderProps {
	todos: ITodo[];
	totalCount: number;
}

export interface IPaginatedTodosResponse {
	items: ITodo[];
	totalCount: number;
	nextPage?: number;
	hasMore: boolean;
}

export type IInfiniteTodosData = InfiniteData<IPaginatedTodosResponse>;

export interface ITodosInfiniteScrollErrorProps {
	message?: string;
	onRetry: () => void;
}

export interface ITodosInfiniteScrollObserverProps {
	isFetchingNextPage: boolean;
	hasNextPage: boolean;
	hasItems: boolean;
	onLoadMore: () => void;
}

export interface ITodosListProps {
	todos: ITodo[];
}

export interface ITodoListItemProps {
	todo: ITodo;
	onToggle: (todo: ITodo) => void;
}

export interface IEditTodoProps {
	todo: ITodo;
}

export interface ITodoFormProps {
	initialTitle?: string;
	onSubmit: (title: string) => Promise<void>;
	submitButtonText: string;
	submittingButtonText: string;
}
