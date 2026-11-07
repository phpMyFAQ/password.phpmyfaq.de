import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../theme/ThemeContext';
import { setTheme } from '../../theme/themeStore';
import { ThemeToggle } from './ThemeToggle';

describe('ThemeToggle Component', () => {
    beforeEach(() => {
        setTheme('light');
    });

    test('offers to switch to dark mode when the theme is light', () => {
        render(
            <ThemeProvider>
                <ThemeToggle />
            </ThemeProvider>
        );
        expect(screen.getByRole('button', { name: 'Toggle theme' })).toHaveAttribute('title', 'Switch to dark mode');
        expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    });

    test('clicking toggles the theme on the document element', () => {
        render(
            <ThemeProvider>
                <ThemeToggle />
            </ThemeProvider>
        );
        fireEvent.click(screen.getByRole('button', { name: 'Toggle theme' }));
        expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
        expect(screen.getByRole('button', { name: 'Toggle theme' })).toHaveAttribute('title', 'Switch to light mode');
    });
});
