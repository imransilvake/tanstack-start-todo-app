import appCss from '@/styles.css?url';

export const HEAD = {
	meta: [
		{
			charSet: 'utf-8',
		},
		{
			name: 'viewport',
			content: 'width=device-width, initial-scale=1',
		},
		{
			title: 'Todos Application',
		},
	],
	links: [
		{
			rel: 'stylesheet',
			href: appCss,
		},
	],
};
