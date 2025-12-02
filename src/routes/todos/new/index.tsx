import { createFileRoute } from '@tanstack/react-router';
import { AddTodo } from '@/screens';

const NewTodoRoute = () => {
	return (
		<div className="container mx-auto max-w-2xl p-8">
			<AddTodo />
		</div>
	);
};

export const Route = createFileRoute('/todos/new/')({
	component: NewTodoRoute,
});
