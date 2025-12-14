import { ErrorComponent, createRouter } from '@tanstack/react-router';
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query';
import { QueryClient } from '@tanstack/react-query';
import { routeTree } from './routeTree.gen';
import NotFound from '@/components/layout/NotFound';

export function getRouter() {
	const queryClient = new QueryClient({
		defaultOptions: {
			queries: {
				staleTime: 1000 * 60 * 5 // 5 minutes
			}
		}
	});

	const router = createRouter({
		routeTree,
		context: { queryClient },
		defaultPreload: 'intent',
		defaultErrorComponent: ErrorComponent,
		defaultNotFoundComponent: NotFound
	});

	setupRouterSsrQueryIntegration({
		router,
		queryClient
	});

	return router;
}

declare module '@tanstack/react-router' {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
