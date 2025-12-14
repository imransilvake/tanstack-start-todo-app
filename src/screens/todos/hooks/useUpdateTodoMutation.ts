import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { InfiniteTodosData } from '@/screens/todos/types';
import { updateTodo } from '@/screens/todos/api/server-functions';

export const useUpdateTodoMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, title }: { id: number; title: string }) => updateTodo({ data: { id, title } }),
		onMutate: async ({ id, title }) => {
			await queryClient.cancelQueries({ queryKey: ['todos', 'infinite'] });
			const previousTodos = queryClient.getQueryData<InfiniteTodosData>(['todos', 'infinite']);
			queryClient.setQueryData<InfiniteTodosData>(['todos', 'infinite'], (old) => {
				if (!old) return old;
				return {
					...old,
					pages: old.pages.map((page) => ({
						...page,
						items: page.items.map((item) => (item.id === id ? { ...item, title } : item))
					}))
				};
			});
			return { previousTodos };
		},
		onError: (err, _, context) => {
			if (context?.previousTodos) {
				queryClient.setQueryData<InfiniteTodosData>(['todos', 'infinite'], context.previousTodos);
			}
			console.error('Failed to update todo:', err);
		},
		onSettled: async () => {
			await queryClient.invalidateQueries({ queryKey: ['todos', 'infinite'] });
		}
	});
};
