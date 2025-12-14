import { RefreshCwIcon } from 'lucide-react';
import type { TodosInfiniteScrollErrorProps } from '@/screens/todos-infinite-scroll/types';
import { Button } from '@/components/atoms/Button';
import { TODO_ERROR_MESSAGES } from '@/lib/constants';

const TodosInfiniteScrollError = ({ message, onRetry }: TodosInfiniteScrollErrorProps) => {
	return (
		<div className="flex flex-col items-center justify-center py-12 text-center">
			<div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg mb-4">
				<p className="text-red-700 dark:text-red-300 font-medium">{TODO_ERROR_MESSAGES.FETCH_ALL_FAILED}</p>
				{message && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{message}</p>}
			</div>
			<Button onClick={onRetry} variant="outline" className="gap-2">
				<RefreshCwIcon className="size-4" />
				Try Again
			</Button>
		</div>
	);
};

export default TodosInfiniteScrollError;
