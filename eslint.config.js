import { tanstackConfig } from '@tanstack/eslint-config';
import tseslint from '@typescript-eslint/eslint-plugin';

export default [
	...tanstackConfig,
	{
		ignores: ['eslint.config.js', 'prettier.config.js', 'commitlint.config.js', '.lintstagedrc.js']
	},
	{
		plugins: { '@typescript-eslint': tseslint },
		rules: {
			'@typescript-eslint/array-type': ['error', { default: 'array' }]
		}
	}
];
