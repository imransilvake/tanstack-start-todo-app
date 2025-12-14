import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { InfiniteTodosData } from '@/screens/todos/types';
import { createTodo, toggleTodo, updateTodo } from '@/screens/todos/api';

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

export const useCreateTodoMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (title: string) => createTodo({ data: { title } }),
		onMutate: async (title) => {
			await queryClient.cancelQueries({ queryKey: ['todos'] });
			const previousTodos = queryClient.getQueryData<InfiniteTodosData>(['todos']);

			const optimisticTodo = {
				id: -Date.now(),
				title,
				isCompleted: false,
				createdAt: new Date()
			};

			queryClient.setQueryData<InfiniteTodosData>(['todos'], (old) => {
				if (!old) return old;
				return {
					...old,
					pages: old.pages.map((page, index) => (index === 0 ? { ...page, items: [optimisticTodo, ...page.items] } : page))
				};
			});

			return { previousTodos };
		},
		onError: (err, _, context) => {
			if (context?.previousTodos) {
				queryClient.setQueryData<InfiniteTodosData>(['todos'], context.previousTodos);
			}
			console.error('Failed to create todo:', err);
		},
		onSettled: async () => {
			await queryClient.invalidateQueries({ queryKey: ['todos'], refetchType: 'all' });
		}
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
						items: page.items.map((item) => (item.id === id ? { ...item, title } : item))
					}))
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
		onSettled: async () => {
			await queryClient.invalidateQueries({ queryKey: ['todos'], refetchType: 'all' });
		}
	});
};
