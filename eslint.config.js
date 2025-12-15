// ✅ TanStack base config with TypeScript support
// ✅ React & React Hooks support
// ✅ Prettier integration (with lint errors)
// ✅ Detection & removal of unused imports
// ✅ Common good rules (e.g. no-console, self-closing-comp)
// ✅ Async/await safety and clean arrow styles
// ✅ TanStack Query recommended rules
// ✅ Barrel files prevention
// ✅ Jest/Test files configuration
import { tanstackConfig } from '@tanstack/eslint-config';
import tanstackQuery from '@tanstack/eslint-plugin-query';
import tseslint from '@typescript-eslint/eslint-plugin';
import prettierConfig from 'eslint-config-prettier';
import barrelFiles from 'eslint-plugin-barrel-files';
import prettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import unusedImports from 'eslint-plugin-unused-imports';
import globals from 'globals';

export default [
	...tanstackConfig,

	{ ignores: ['eslint.config.js', 'prettier.config.js', 'commitlint.config.js', '.lintstagedrc.js'] },

	{
		files: ['**/*.{js,jsx,ts,tsx}'],
		plugins: {
			'@typescript-eslint': tseslint,
			'barrel-files': barrelFiles
		},
		rules: {
			'@typescript-eslint/array-type': ['error', { default: 'array' }],
			'barrel-files/avoid-re-export-all': ['error'],
			'arrow-body-style': ['error', 'as-needed'],
			'no-console': ['warn', { allow: ['info', 'warn', 'error'] }],
			'no-nested-ternary': 'error'
		}
	},

	{
		files: ['**/*.ts', '**/*.tsx'],
		rules: {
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
			'react-hooks': reactHooks,
			'unused-imports': unusedImports
		},
		settings: {
			react: { version: 'detect' }
		},
		rules: {
			...react.configs.recommended.rules,
			...reactHooks.configs.recommended.rules,
			'unused-imports/no-unused-imports': 'error',
			'react/prop-types': 'off',
			'react/react-in-jsx-scope': 'off',
			'react-hooks/exhaustive-deps': 'error',
			'react/self-closing-comp': ['error', { component: true, html: true }],
			'react/function-component-definition': ['error', { namedComponents: 'arrow-function', unnamedComponents: 'arrow-function' }],
			'react/no-unescaped-entities': 'off'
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
		files: ['**/*.test.ts', '**/*.test.tsx', '**/*.spec.ts', '**/*.spec.tsx', '**/__mocks__/**/*.ts', '**/__mocks__/**/*.tsx'],
		languageOptions: {
			globals: { ...globals.jest }
		}
	}
];
