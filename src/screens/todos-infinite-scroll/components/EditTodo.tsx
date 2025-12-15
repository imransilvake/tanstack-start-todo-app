import { Link, useRouter } from '@tanstack/react-router';
import { ArrowLeftIcon } from 'lucide-react';
import TodoForm from './TodoForm';
import type { IEditTodoProps } from '@/screens/todos-infinite-scroll/types';
import { useUpdateTodoMutation } from '@/screens/todos-infinite-scroll/hooks/useUpdateTodoMutation';
import { ROUTES } from '@/config/routes';

const EditTodo = ({ todo }: IEditTodoProps) => {
	const { id, title } = todo;
	const router = useRouter();
	const updateTodoMutation = useUpdateTodoMutation();

	const onBack = () => router.history.back();

	const handleSubmit = async (newTitle: string): Promise<void> => {
		await updateTodoMutation.mutateAsync(
			{ id, title: newTitle },
			{
				onSuccess: () => {
					router.invalidate();
					onBack();
				}
			}
		);
	};

	return (
		<div className="Todos-Edit">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-bold mb-2">Edit Todo</h1>
				<Link to={ROUTES.HOME} className="flex items-center gap-2">
					<ArrowLeftIcon />
					Go to Todos
				</Link>
			</div>
			<TodoForm initialTitle={title} onSubmit={handleSubmit} submitButtonText="Update Todo" submittingButtonText="Updating..." />
		</div>
	);
};

export default EditTodo;
