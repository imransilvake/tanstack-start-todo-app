import { ErrorComponent, createFileRoute } from '@tanstack/react-router';
import AddTodo from '@/screens/todos-infinite-scroll/components/AddTodo';
import { ROUTES } from '@/config/routes';

const NewTodoRoute = () => <AddTodo />;

export const Route = createFileRoute(`${ROUTES.TODOS.NEW}/`)({
	component: NewTodoRoute,
	errorComponent: ErrorComponent
});
