import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as Sentry from '@sentry/tanstackstart-react';
import type { IInfiniteTodosData } from '@/screens/todos-infinite-scroll/types';
import { createTodo } from '@/screens/todos-infinite-scroll/api/server-functions';
import { todoKeys } from '@/config/query-keys';

export const useCreateTodoMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (title: string) => createTodo({ data: { title } }),
		onMutate: async (title) => {
			await queryClient.cancelQueries({ queryKey: todoKeys.infinite() });
			const previousTodos = queryClient.getQueryData<IInfiniteTodosData>(todoKeys.infinite());

			const optimisticTodo = {
				id: -Date.now(),
				title,
				isCompleted: false,
				createdAt: new Date().toISOString()
			};

			queryClient.setQueryData<IInfiniteTodosData>(todoKeys.infinite(), (old) => {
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
				queryClient.setQueryData<IInfiniteTodosData>(todoKeys.infinite(), context.previousTodos);
			}
			Sentry.captureException(err);
		},
		onSettled: async () => {
			await queryClient.invalidateQueries({ queryKey: todoKeys.infinite() });
		}
	});
};
