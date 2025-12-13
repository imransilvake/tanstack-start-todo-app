import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTodo, toggleTodo, updateTodo } from '../api';
import type { InfiniteTodosData } from '../types';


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
						items: page.items.map((item) => (item.id === todoId ? { ...item, isCompleted: !item.isCompleted } : item)),
					})),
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
		onSettled: () => {
			queryClient.invalidateQueries({ queryKey: ['todos'] });
		},
	});
};

export const useCreateTodoMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (title: string) => createTodo({ data: { title } }),
		onError: (err) => {
			console.error('Failed to create todo:', err);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['todos'] });
		},
	});
};

export const useUpdateTodoMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, title }: { id: number; title: string }) => updateTodo({ data: { id, title } }),
		onMutate: async ({ id, title }) => {
			await queryClient.cancelQueries({ queryKey: ['todos'] });
			const previousTodos = queryClient.getQueryData<InfiniteTodosData>(['todos']);
			queryClient.setQueryData<InfiniteTodosData>(['todos'], (old) => {
				if (!old) return old;
				return {
					...old,
					pages: old.pages.map((page) => ({
						...page,
						items: page.items.map((item) => (item.id === id ? { ...item, title } : item)),
					})),
				};
			});
			return { previousTodos };
		},
		onError: (err, _, context) => {
			if (context?.previousTodos) {
				queryClient.setQueryData<InfiniteTodosData>(['todos'], context.previousTodos);
			}
			console.error('Failed to update todo:', err);
		},
		onSettled: () => {
			queryClient.invalidateQueries({ queryKey: ['todos'] });
		},
	});
};
