import { useInfiniteQuery } from '@tanstack/react-query';
import { todosInfiniteQueryConfig } from '@/screens/todos-infinite-scroll/config/query-config';

export const useFetchTodosList = () => {
	const query = useInfiniteQuery({ ...todosInfiniteQueryConfig });
	return query;
};
