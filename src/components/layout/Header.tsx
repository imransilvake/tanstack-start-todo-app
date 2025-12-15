import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

const Header = () => {
	return (
		<header className="sticky top-0 z-50 w-full mb-4 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
			<div className="container flex h-14 items-center justify-end gap-2 px-4">
				<LanguageSwitcher />
				<ThemeToggle />
			</div>
		</header>
	);
};

export default Header;
