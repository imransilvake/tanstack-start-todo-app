import { tanstackConfig } from '@tanstack/eslint-config';
import tseslint from '@typescript-eslint/eslint-plugin';
import barrelFiles from 'eslint-plugin-barrel-files';

export default [
	...tanstackConfig,
	{
		ignores: ['eslint.config.js', 'prettier.config.js', 'commitlint.config.js', '.lintstagedrc.js']
	},
	{
		plugins: {
			'@typescript-eslint': tseslint,
			'barrel-files': barrelFiles
		},
		rules: {
			'@typescript-eslint/array-type': ['error', { default: 'array' }],
			'barrel-files/avoid-re-export-all': ['error']
		}
	}
];
