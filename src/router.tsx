import { ErrorComponent, createRouter } from '@tanstack/react-router';
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query';
import { QueryClient } from '@tanstack/react-query';
import * as Sentry from '@sentry/tanstackstart-react';
import { useEffect } from 'react';
import { routeTree } from './routeTree.gen';
import type { QueryClientConfig } from '@tanstack/react-query';
import type { IRouterContext } from '@/types/index';
import { I18nInitialize } from '@/i18n/init';
import NotFound from '@/components/layout/NotFound';
import { environmentClient } from '@/config/env.client';

const queryOptions: QueryClientConfig = {
	defaultOptions: {
		queries: {
			staleTime: 1000 * 60 * 2 // 2 minutes
		}
	}
};

export const getRouter = () => {
	const queryClient = new QueryClient(queryOptions);
	const i18n = I18nInitialize();

	const routerContext: IRouterContext = { queryClient, i18n };

	const router = createRouter({
		routeTree,
		context: routerContext,
		defaultPreload: 'intent',
		defaultErrorComponent: DefaultErrorComponent,
		defaultNotFoundComponent: NotFound
	});

	setupRouterSsrQueryIntegration({ router, queryClient });

	if (!router.isServer) {
		Sentry.init({
			dsn: environmentClient.VITE_PUBLIC_SENTRY_DSN,

			// Adds request headers and IP for users, for more info visit:
			// https://docs.sentry.io/platforms/javascript/guides/tanstackstart-react/configuration/options/#sendDefaultPii
			sendDefaultPii: true,

			integrations: []
		});
	}

	return router;
};

const DefaultErrorComponent = ({ error }: { error: Error }) => {
	useEffect(() => {
		console.error(error);
		Sentry.captureException(error);
	}, [error]);

	return <ErrorComponent error={error} />;
};
