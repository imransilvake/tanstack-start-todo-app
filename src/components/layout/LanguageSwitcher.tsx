import { useTranslation } from 'react-i18next';
import type { ILocale } from '@/i18n/utils';
import { cn } from '@/utils/helpers';
import { locales } from '@/i18n/utils';

const LanguageSwitcher = () => {
	const { i18n } = useTranslation();

	const classNames = (locale: ILocale) =>
		cn(
			'px-2.5 py-1 text-sm font-medium rounded-md transition-colors',
			locale === i18n.language
				? 'bg-primary text-primary-foreground'
				: 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
		);

	return (
		<div className="flex gap-1">
			{locales.map((locale) => (
				<button key={locale} onClick={() => i18n.changeLanguage(locale)} className={classNames(locale)}>
					{locale.toUpperCase()}
				</button>
			))}
		</div>
	);
};

export default LanguageSwitcher;
