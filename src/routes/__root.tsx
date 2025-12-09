import { TanStackDevtools } from '@tanstack/react-devtools';
import {
	ErrorComponent,
	HeadContent,
	Link,
	Scripts,
	createRootRoute,
} from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import type { ReactNode } from 'react';
import Header from '@/frame/Header';

import appCss from '@/styles.css?url';
import { ROUTES } from '@/lib';

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 1000 * 60, // 1 minute
		},
	},
});

interface RootDocumentProps {
	children: ReactNode;
}

const RootDocument = ({ children }: RootDocumentProps): JSX.Element => {
	return (
		<html lang="en" className="dark">
			<head>
				<HeadContent />
			</head>
			<body>
				<QueryClientProvider client={queryClient}>
					<Header />
					{children}
					<TanStackDevtools
						config={{ position: 'bottom-right' }}
						plugins={[
							{
								name: 'Tanstack Router',
								render: <TanStackRouterDevtoolsPanel />,
							},
						]}
					/>
					<Scripts />
				</QueryClientProvider>
			</body>
		</html>
	);
};

const NotFound = (): JSX.Element => {
	return (
		<div className="flex flex-col items-center justify-center min-h-screen p-8">
			<h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
			<p className="text-gray-600 mb-8">
				The page you're looking for doesn't exist.
			</p>
			<Link
				to={ROUTES.HOME}
				className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
			>
				Go Home
			</Link>
		</div>
	);
};

export const Route = createRootRoute({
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
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
	errorComponent: ErrorComponent,
});
