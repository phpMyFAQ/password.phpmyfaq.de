import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../theme/ThemeContext';
import { Header } from './Header';

const renderHeader = () =>
    render(
        <ThemeProvider>
            <Header />
        </ThemeProvider>
    );

describe('Header Component', () => {
    test('renders the phpMyFAQ logo linking to the main site', () => {
        renderHeader();
        const img = screen.getByAltText('Logo of phpMyFAQ');
        expect(img).toHaveAttribute('src', '/logo-transparent.svg');
        expect(img.closest('a')).toHaveAttribute('href', 'https://www.phpmyfaq.de/');
    });

    test('renders the main navigation with links to www.phpmyfaq.de', () => {
        renderHeader();
        const nav = screen.getByRole('navigation', { name: 'Main navigation' });
        expect(nav).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Features' })).toHaveAttribute(
            'href',
            'https://www.phpmyfaq.de/features'
        );
        expect(screen.getByRole('link', { name: 'Documentation' })).toHaveAttribute(
            'href',
            'https://www.phpmyfaq.de/documentation'
        );
        expect(screen.getByRole('link', { name: 'Support' })).toHaveAttribute(
            'href',
            'https://www.phpmyfaq.de/support'
        );
        expect(screen.getByRole('link', { name: 'Download' })).toHaveAttribute(
            'href',
            'https://www.phpmyfaq.de/download'
        );
    });

    test('renders the GitHub link and the theme toggle', () => {
        renderHeader();
        expect(screen.getByRole('link', { name: 'phpMyFAQ on GitHub' })).toHaveAttribute(
            'href',
            'https://github.com/thorsten/phpMyFAQ'
        );
        expect(screen.getByRole('button', { name: 'Toggle theme' })).toBeInTheDocument();
    });

    test('mobile navigation toggle updates aria-expanded', () => {
        renderHeader();
        // The toggle is display:none on desktop widths and hidden elements have no accessible name,
        // so look it up by its aria-label attribute.
        const toggle = screen.getByLabelText('Toggle navigation');
        expect(toggle).toHaveAttribute('aria-expanded', 'false');
        fireEvent.click(toggle);
        expect(toggle).toHaveAttribute('aria-expanded', 'true');
    });
});
