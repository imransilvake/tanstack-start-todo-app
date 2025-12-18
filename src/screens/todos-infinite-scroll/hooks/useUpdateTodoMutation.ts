import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as Sentry from '@sentry/tanstackstart-react';
import type { IInfiniteTodosData } from '@/screens/todos-infinite-scroll/types';
import { updateTodo } from '@/screens/todos-infinite-scroll/api/server-functions';
import { todoKeys } from '@/config/query-keys';

export const useUpdateTodoMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, title }: { id: number; title: string }) => updateTodo({ data: { id, title } }),
		onMutate: async ({ id, title }) => {
			await queryClient.cancelQueries({ queryKey: todoKeys.infinite() });
			const previousTodos = queryClient.getQueryData<IInfiniteTodosData>(todoKeys.infinite());
			queryClient.setQueryData<IInfiniteTodosData>(todoKeys.infinite(), (old) => {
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
				queryClient.setQueryData<IInfiniteTodosData>(todoKeys.infinite(), context.previousTodos);
			}
			Sentry.captureException(err);
		},
		onSettled: async () => {
			await queryClient.invalidateQueries({ queryKey: todoKeys.infinite() });
		}
	});
};
