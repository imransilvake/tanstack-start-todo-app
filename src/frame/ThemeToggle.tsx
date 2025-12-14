import { Monitor, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { useTheme } from '@/theme/ThemeProvider';

const ThemeToggle = () => {
	const { theme, setTheme } = useTheme();

	const cycleTheme = () => {
		setTheme(theme === 'light' ? 'dark' : 'light');
	};

	const getIcon = () => {
		switch (theme) {
			case 'light':
				return <Sun className="size-4" />;
			case 'dark':
				return <Moon className="size-4" />;
			default:
				return <Monitor className="size-4" />;
		}
	};

	const getLabel = () => {
		switch (theme) {
			case 'light':
				return 'Light mode';
			case 'dark':
				return 'Dark mode';
			default:
				return 'Toggle theme';
		}
	};

	return (
		<Button variant="ghost" size="icon" onClick={cycleTheme} aria-label={getLabel()} title={getLabel()}>
			{getIcon()}
		</Button>
	);
};

export default ThemeToggle;
