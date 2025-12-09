import { useMutation } from '@tanstack/react-query';
import { toggleTodo } from '../api';
import type { Todo } from '../db';
import type { PaginatedTodosResponse } from '@/screens/todos-infinite-scroll';
import { queryClient } from '@/lib';

export const ToggleTodoMutation = useMutation({
	mutationFn: (todoId: number) => toggleTodo({ data: { id: todoId } }),
	onMutate: async (todoId) => {
		await queryClient.cancelQueries({ queryKey: ['todos'] });
		const previousTodos = queryClient.getQueryData(['todos']);
		queryClient.setQueryData(['todos'], (old: any) => {
			if (!old) return old;
			return {
				...old,
				pages: old.pages.map((page: PaginatedTodosResponse) => ({
					...page,
					items: page.items.map((item: Todo) => (item.id === todoId ? { ...item, completed: !item.isCompleted } : item)),
				})),
			};
		});
		return { previousTodos };
	},
	onError: (err, _, context) => {
		if (context?.previousTodos) {
			queryClient.setQueryData(['todos'], context.previousTodos);
		}
		console.error('Failed to toggle todo:', err);
	},
	onSettled: () => {
		queryClient.invalidateQueries({ queryKey: ['todos'] });
	},
});
