import { ErrorComponent, HeadContent, Outlet, Scripts, createRootRouteWithContext } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QueryClientProvider } from '@tanstack/react-query';
import { I18nextProvider } from 'react-i18next';
import type { PropsWithChildren } from 'react';
import type { IRouterContext } from '@/types/index';
import Header from '@/components/layout/Header';
import NotFound from '@/components/layout/NotFound';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { getThemeServerFn } from '@/theme/utils';
import { getHead } from '@/utils/head';

const RootDocument = ({ children }: PropsWithChildren) => {
	const { queryClient, i18n } = Route.useRouteContext();
	const theme = Route.useLoaderData();

	return (
		<I18nextProvider i18n={i18n}>
			<html className={theme} lang={i18n.language} suppressHydrationWarning>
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
		</I18nextProvider>
	);
};

export const Route = createRootRouteWithContext<IRouterContext>()({
	head: ({ match: { context } }) => getHead(context.i18n),
	component: () => <Outlet />,
	loader: () => getThemeServerFn(),
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
	errorComponent: ErrorComponent
});
