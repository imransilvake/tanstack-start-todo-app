import { Link } from '@tanstack/react-router';
import { PlusIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { ITodo } from '@/db/schema';
import type { ITodosHeaderProps } from '@/screens/todos-infinite-scroll/types';
import { ROUTES } from '@/config/routes';
import { Badge } from '@/components/atoms/Badge';

const TodosHeader = ({ todos, totalCount }: ITodosHeaderProps) => {
	const completedCount = todos.filter((todo: ITodo) => todo.isCompleted).length;
	const { t } = useTranslation();

	return (
		<div className="Todos-Header">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-bold mb-2">Completed Todos</h1>
				<Link to={ROUTES.TODOS.NEW} className="flex items-center gap-2">
					<PlusIcon />
					{t('todo_add')}
				</Link>
			</div>
			<Badge variant="outline" className="text-md mb-4">
				{completedCount} of {totalCount} completed
			</Badge>
		</div>
	);
};

export default TodosHeader;
