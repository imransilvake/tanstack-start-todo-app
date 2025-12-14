const mapFilenames = (filenames) => filenames.map((f) => `"${path.relative(process.cwd(), f)}"`).join(' ');
const buildEslintCommand = (filenames) => `eslint --fix ${mapFilenames(filenames)}`;
const buildPrettierCommand = (filenames) => `prettier --write ${mapFilenames(filenames)}`;

export default {
	'*.{ts,tsx}': () => 'tsc --noEmit',
	'*.{js,jsx,ts,tsx}': [buildEslintCommand, buildPrettierCommand],
	'*.{json,md}': [buildPrettierCommand],
	task: async (files) => {
		console.log('Staged JS files:', files);
	}
};
