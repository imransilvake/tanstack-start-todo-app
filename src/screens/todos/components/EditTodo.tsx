import { Link, useNavigate, useRouter } from '@tanstack/react-router';
import { ArrowLeftIcon } from 'lucide-react';
import TodoForm from './TodoForm';
import type { EditTodoProps } from '@/screens/todos/types';
import { updateTodo } from '@/screens/todos/api';
import { ROUTES } from '@/lib';

const EditTodo = ({ todo }: EditTodoProps): JSX.Element => {
	const { id, title } = todo;
	const navigate = useNavigate();
	const router = useRouter();

	const handleSubmit = async (newTitle: string): Promise<void> => {
		await updateTodo({ data: { id, title: newTitle } });
		router.invalidate();
		navigate({ to: ROUTES.TODOS.INDEX });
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
			<TodoForm
				initialTitle={title}
				onSubmit={handleSubmit}
				submitButtonText="Update Todo"
				submittingButtonText="Updating..."
			/>
		</div>
	);
};
export default EditTodo;
