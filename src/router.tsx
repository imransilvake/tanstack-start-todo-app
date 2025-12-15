import { ErrorComponent, createRouter } from '@tanstack/react-router';
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query';
import { QueryClient } from '@tanstack/react-query';
import { routeTree } from './routeTree.gen';
import type { IRouterContext } from '@/types/index';
import { I18nInitialize } from '@/i18n/init';
import NotFound from '@/components/layout/NotFound';

const queryOptions = {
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
		defaultErrorComponent: ErrorComponent,
		defaultNotFoundComponent: NotFound
	});

	setupRouterSsrQueryIntegration({ router, queryClient });

	return router;
};
