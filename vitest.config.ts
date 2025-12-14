import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config';

export default mergeConfig(
	viteConfig,
	defineConfig({
		test: {
			globals: true,
			environment: 'jsdom',
			include: ['src/components/**/*.{test,spec}.{ts,tsx}'],
			coverage: {
				provider: 'v8',
				include: ['src/components/**/*.{ts,tsx}'],
				exclude: ['src/**/*.{test,spec}.{ts,tsx}', 'src/**/index.ts', 'src/routes/**'],
				reporter: ['text', 'html', 'json', 'cobertura'],
				reportsDirectory: './coverage',
				thresholds: {
					lines: 50,
					functions: 50,
					branches: 40,
					statements: 50
				}
			}
		}
	})
);
