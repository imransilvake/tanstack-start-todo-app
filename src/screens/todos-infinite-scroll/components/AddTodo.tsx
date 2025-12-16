import { Link, useRouter } from '@tanstack/react-router';
import { ArrowLeftIcon } from 'lucide-react';
import TodoForm from './TodoForm';
import { useCreateTodoMutation } from '@/screens/todos-infinite-scroll/hooks/useCreateTodoMutation';
import { ROUTES } from '@/config/routes';

const AddTodo = () => {
	const router = useRouter();
	const createTodoMutation = useCreateTodoMutation();

	const handleSubmit = async (title: string): Promise<void> => {
		await createTodoMutation.mutateAsync(title, {
			onSuccess: () => {
				router.invalidate();
				router.navigate({ to: ROUTES.TODOS.INDEX });
			}
		});
	};

	return (
		<div className="Todos-New">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-bold mb-2">Add New Todo</h1>
				<Link to={ROUTES.TODOS.INDEX} className="flex items-center gap-2">
					<ArrowLeftIcon />
					Go to Todos
				</Link>
			</div>
			<TodoForm onSubmit={handleSubmit} submitButtonText="Create Todo" submittingButtonText="Creating..." />
		</div>
	);
};

export default AddTodo;
