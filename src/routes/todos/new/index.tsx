import { createFileRoute } from '@tanstack/react-router';
import AddTodo from '@/screens/todos/components/AddTodo';
import { ROUTES } from '@/lib/routes';

const NewTodoRoute = () => <AddTodo />;

export const Route = createFileRoute(`${ROUTES.TODOS.NEW}/`)({
	component: NewTodoRoute
});
