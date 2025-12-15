import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import { useTheme } from '@/theme/ThemeProvider';

const ThemeToggle = () => {
	const { theme, setTheme } = useTheme();

	const cycleTheme = () => {
		setTheme(theme === 'light' ? 'dark' : 'light');
	};

	const getIcon = () => (theme === 'light' ? <Sun className="size-4" /> : <Moon className="size-4" />);
	const getLabel = () => (theme === 'light' ? 'Light mode' : 'Dark mode');

	return (
		<Button variant="ghost" size="icon" onClick={cycleTheme} aria-label={getLabel()} title={getLabel()}>
			{getIcon()}
		</Button>
	);
};

export default ThemeToggle;
