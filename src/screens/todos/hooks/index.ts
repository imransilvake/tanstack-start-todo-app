import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toggleTodo } from '../api';
import type { Todo } from '../db';
import type { PaginatedTodosResponse } from '@/screens/todos-infinite-scroll';

/**
 * Hook to toggle a todo's completion status
 * This hook handles optimistic updates and cache invalidation
 */
export const useToggleTodoMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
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
						items: page.items.map((item: Todo) =>
							item.id === todoId ? { ...item, isCompleted: !item.isCompleted } : item,
						),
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
};
