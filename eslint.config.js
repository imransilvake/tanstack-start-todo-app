// ✅ TanStack base config with TypeScript support
// ✅ React & React Hooks support
// ✅ Prettier integration (with lint errors)
// ✅ Detection & removal of unused imports
// ✅ Common good rules (e.g. no-console, self-closing-comp)
// ✅ Async/await safety and clean arrow styles
// ✅ TanStack Query recommended rules
// ✅ Barrel files prevention
// ✅ Jest/Test files configuration
// ✅ JSX a11y support
import { tanstackConfig } from '@tanstack/eslint-config';
import tanstackQuery from '@tanstack/eslint-plugin-query';
import prettierConfig from 'eslint-config-prettier';
import barrelFiles from 'eslint-plugin-barrel-files';
import prettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import unusedImports from 'eslint-plugin-unused-imports';
import globals from 'globals';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default [
	...tanstackConfig,

	{ ignores: ['eslint.config.js', 'prettier.config.js', 'commitlint.config.js', '.lintstagedrc.js'] },

	{
		files: ['**/*.ts', '**/*.tsx'],
		rules: {
			'@typescript-eslint/array-type': ['error', { default: 'array' }],
			'@typescript-eslint/no-shadow': 'error',
			'@typescript-eslint/no-unused-expressions': ['error', { allowShortCircuit: true }],
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					args: 'all',
					argsIgnorePattern: '^_',
					caughtErrors: 'all',
					caughtErrorsIgnorePattern: '^_',
					destructuredArrayIgnorePattern: '^_',
					varsIgnorePattern: '^_',
					ignoreRestSiblings: true
				}
			],
			'@typescript-eslint/naming-convention': [
				'error',
				{ selector: 'variable', format: ['camelCase', 'PascalCase', 'UPPER_CASE'], leadingUnderscore: 'allow' },
				{ selector: 'function', format: ['camelCase', 'PascalCase'] },
				{ selector: 'parameter', format: ['camelCase'], leadingUnderscore: 'allow' },
				{ selector: 'memberLike', modifiers: ['private'], format: ['camelCase'], leadingUnderscore: 'require' },
				{ selector: 'typeLike', format: ['PascalCase'] },
				{ selector: 'interface', format: ['PascalCase'], prefix: ['I'] },
				{ selector: 'typeAlias', format: ['PascalCase'], prefix: ['I'] }
			]
		}
	},

	{
		files: ['**/*.tsx', '**/*.jsx'],
		plugins: {
			react,
			'react-hooks': reactHooks
		},
		settings: {
			react: { version: 'detect' }
		},
		rules: {
			...react.configs.recommended.rules,
			...reactHooks.configs.recommended.rules,
			'react/prop-types': 'off',
			'react/react-in-jsx-scope': 'off',
			'react-hooks/exhaustive-deps': 'error',
			'react/self-closing-comp': ['error', { component: true, html: true }],
			'react/function-component-definition': ['error', { namedComponents: 'arrow-function', unnamedComponents: 'arrow-function' }],
			'react/no-unescaped-entities': 'off'
		}
	},

	{
		files: ['**/*.{js,jsx,ts,tsx}'],
		plugins: {
			'unused-imports': unusedImports,
			'barrel-files': barrelFiles
		},
		rules: {
			'unused-imports/no-unused-imports': 'error',
			'barrel-files/avoid-re-export-all': ['error'],
			'arrow-body-style': ['error', 'as-needed'],
			'no-console': ['warn', { allow: ['info', 'warn', 'error'] }],
			'no-nested-ternary': 'error'
		}
	},

	{
		files: ['**/*.ts', '**/*.tsx'],
		plugins: { '@tanstack/query': tanstackQuery },
		rules: {
			...tanstackQuery.configs.recommended.rules
		}
	},

	{
		files: ['**/*.{js,jsx,ts,tsx}'],
		plugins: { prettier },
		rules: {
			...prettierConfig.rules,
			'prettier/prettier': 'error'
		}
	},

	{
		files: ['**/*.{js,jsx,ts,tsx}'],
		plugins: {
			'jsx-a11y': jsxA11y
		},
		rules: {
			...jsxA11y.configs.recommended.rules
		}
	},

	{
		files: ['**/*.test.ts', '**/*.test.tsx', '**/*.spec.ts', '**/*.spec.tsx', '**/__mocks__/**/*.ts', '**/__mocks__/**/*.tsx'],
		languageOptions: {
			globals: { ...globals.jest }
		}
	}
];
