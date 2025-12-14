import { ErrorComponent, HeadContent, Outlet, Scripts, createRootRouteWithContext } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';
import type { QueryClient } from '@tanstack/react-query';
import Header from '@/components/layout/Header';
import NotFound from '@/components/layout/NotFound';
import { HEAD } from '@/lib/head';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { getThemeServerFn } from '@/theme/utils';

const RootDocument = ({ children }: PropsWithChildren) => {
	const theme = Route.useLoaderData();
	const { queryClient } = Route.useRouteContext();

	return (
		<html className={theme} lang="en" suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body>
				<QueryClientProvider client={queryClient}>
					<ThemeProvider theme={theme}>
						<main className="container mx-auto max-w-2xl p-8">
							<Header />
							{children}
						</main>
					</ThemeProvider>
					<ReactQueryDevtools buttonPosition="bottom-left" />
				</QueryClientProvider>
				<TanStackRouterDevtools position="bottom-right" />
				<Scripts />
			</body>
		</html>
	);
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
	head: () => HEAD,
	component: () => <Outlet />,
	loader: () => getThemeServerFn(),
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
	errorComponent: ErrorComponent
});
