import { ErrorComponent, Link, createFileRoute } from '@tanstack/react-router';
import { ROUTES } from '@/config/routes';

const HomeRoute = () => (
	<div className="container mx-auto max-w-2xl p-8">
		<div className="flex flex-col items-center justify-center min-h-[60vh]">
			<h1 className="text-4xl font-bold mb-4">Welcome</h1>
			<p className="text-gray-600 mb-8">This is the home page.</p>
			<Link to={ROUTES.TODOS.INDEX} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
				View Todos
			</Link>
		</div>
	</div>
);

export const Route = createFileRoute(ROUTES.HOME)({
	component: HomeRoute,
	errorComponent: ErrorComponent
});
