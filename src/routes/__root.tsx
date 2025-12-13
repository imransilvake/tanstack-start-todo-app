import { ErrorComponent, HeadContent, Link, Outlet, Scripts, createRootRouteWithContext } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QueryClientProvider } from '@tanstack/react-query';
import type { QueryClient } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import Header from '@/frame/Header';

import appCss from '@/styles.css?url';
import { ROUTES, queryClient } from '@/lib';

const RootDocument = ({ children }: { children: ReactNode }) => {
	return (
		<html lang="en" className="dark">
			<head>
				<HeadContent />
			</head>
			<body>
				<QueryClientProvider client={queryClient}>
					<Header />
					{children}
					<ReactQueryDevtools buttonPosition="bottom-left" />
					<TanStackRouterDevtools position="bottom-right" />
					<Scripts />
				</QueryClientProvider>
			</body>
		</html>
	);
};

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

export const Route = createRootRouteWithContext<{
	queryClient: QueryClient;
}>()({
	head: () => ({
		meta: [
			{
				charSet: 'utf-8',
			},
			{
				name: 'viewport',
				content: 'width=device-width, initial-scale=1',
			},
			{
				title: 'TanStack Start Starter',
			},
		],
		links: [
			{
				rel: 'stylesheet',
				href: appCss,
			},
		],
	}),
	component: () => <Outlet />,
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
	errorComponent: ErrorComponent,
});
