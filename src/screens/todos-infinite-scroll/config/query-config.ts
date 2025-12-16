import type { IInfiniteTodosData, IPaginatedTodosResponse } from '@/screens/todos-infinite-scroll/types';
import { getTodosPaginated } from '@/screens/todos-infinite-scroll/api/server-functions';
import { todoKeys } from '@/config/query-keys';

export const todosInfiniteQueryConfig = {
	queryKey: todoKeys.infinite(),
	queryFn: ({ pageParam = 0 }: { pageParam?: number }) => getTodosPaginated({ data: { page: pageParam } }),
	getNextPageParam: (lastPage: IPaginatedTodosResponse) => lastPage.nextPage,
	initialPageParam: 0 as const,
	select: (data: IInfiniteTodosData) => ({
		pages: data.pages,
		allTodos: data.pages.flatMap((page) => page.items)
	})
};
