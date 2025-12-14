import { createFileRoute } from '@tanstack/react-router';
import { AddTodo } from '@/screens/todos';
import { ROUTES } from '@/lib';

const NewTodoRoute = () => {
	return <AddTodo />;
};

export const Route = createFileRoute(`${ROUTES.TODOS.NEW}/`)({
	component: NewTodoRoute
});
