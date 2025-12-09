import type { Todo } from '@/types';

export interface TodoFormProps {
	initialTitle?: string;
	onSubmit: (title: string) => Promise<void>;
	submitButtonText: string;
	submittingButtonText: string;
}

export interface TodoListItemProps {
	todo: Todo;
	onToggle: (todo: Todo) => void;
	isToggling: boolean;
}

export interface TodosListProps {
	todos: Todo[];
}

export interface EditTodoProps {
	todo: Todo;
}
