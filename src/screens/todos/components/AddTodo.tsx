import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowLeftIcon } from 'lucide-react';
import TodoForm from './TodoForm';
import { createTodo } from '@/screens/todos/api';
import { ROUTES } from '@/lib';

const AddTodo = (): JSX.Element => {
	const navigate = useNavigate();

	const handleSubmit = async (title: string): Promise<void> => {
		await createTodo({ data: { title } });
		navigate({ to: ROUTES.TODOS.INDEX });
	};

	return (
		<div className="Todos-New">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-bold mb-2">Add New Todo</h1>
				<Link to={ROUTES.HOME} className="flex items-center gap-2">
					<ArrowLeftIcon />
					Go to Todos
				</Link>
			</div>
			<TodoForm
				onSubmit={handleSubmit}
				submitButtonText="Create Todo"
				submittingButtonText="Creating..."
			/>
		</div>
	);
};
export default AddTodo;
