import { Link } from '@tanstack/react-router';
import { ROUTES } from '@/lib/routes';

const NotFound = () => {
	return (
		<div className="flex flex-col items-center justify-center min-h-screen p-8">
			<h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
			<p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
			<Link to={ROUTES.HOME} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
				Go Home
			</Link>
		</div>
	);
};

export default NotFound;
