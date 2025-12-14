import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { InfiniteTodosData } from '@/screens/todos/types';
import { toggleTodo } from '@/screens/todos/api';

export const useToggleTodoMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (todoId: number) => toggleTodo({ data: { id: todoId } }),
		onMutate: async (todoId) => {
			await queryClient.cancelQueries({ queryKey: ['todos'] });
			const previousTodos = queryClient.getQueryData<InfiniteTodosData>(['todos']);
			queryClient.setQueryData<InfiniteTodosData>(['todos'], (old) => {
				if (!old) return old;
				return {
					...old,
					pages: old.pages.map((page) => ({
						...page,
						items: page.items.map((item) => (item.id === todoId ? { ...item, isCompleted: !item.isCompleted } : item))
					}))
				};
			});
			return { previousTodos };
		},
		onError: (err, _, context) => {
			if (context?.previousTodos) {
				queryClient.setQueryData<InfiniteTodosData>(['todos'], context.previousTodos);
			}
			console.error('Failed to toggle todo:', err);
		},
		onSettled: async () => {
			await queryClient.invalidateQueries({ queryKey: ['todos'], refetchType: 'all' });
		}
	});
};
