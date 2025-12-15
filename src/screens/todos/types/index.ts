import type { InfiniteData } from '@tanstack/react-query';
import type { ITodo } from '@/db/schema';
import type { IPaginatedTodosResponse } from '@/screens/todos-infinite-scroll/types';

export interface ITodosListProps {
	todos: ITodo[];
}

export interface IEditTodoProps {
	todo: ITodo;
}

export interface ITodoListItemProps {
	todo: ITodo;
	onToggle: (todo: ITodo) => void;
}

export interface ITodoFormProps {
	initialTitle?: string;
	onSubmit: (title: string) => Promise<void>;
	submitButtonText: string;
	submittingButtonText: string;
}

export type IInfiniteTodosData = InfiniteData<IPaginatedTodosResponse>;
