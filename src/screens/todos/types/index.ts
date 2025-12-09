import type { Todo } from '@/types';

export interface TodosListProps {
	todos: Todo[];
}

export interface EditTodoProps {
	todo: Todo;
}

export interface TodoListItemProps {
	todo: Todo;
	onToggle: (todo: Todo) => void;
	isToggling: boolean;
}

export interface TodoFormProps {
	initialTitle?: string;
	onSubmit: (title: string) => Promise<void>;
	submitButtonText: string;
	submittingButtonText: string;
}
