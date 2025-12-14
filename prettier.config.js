/** @type {import('prettier').Config} */
const config = {
	semi: true,
	singleQuote: true,
	printWidth: 140,
	useTabs: true,
	tabWidth: 4,
	trailingComma: 'none',
	bracketSpacing: true,
	htmlWhitespaceSensitivity: 'ignore',
	bracketSameLine: true,
	overrides: [{ files: '*.svg', options: { parser: 'html' } }]
};

export default config;
