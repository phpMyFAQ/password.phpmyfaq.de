import { render, screen } from '@testing-library/react';
import { Footer } from './Footer';

describe('Footer Component', () => {
    test('renders the copyright line with the current year', () => {
        render(<Footer />);
        const year = new Date().getFullYear();
        expect(screen.getByText(new RegExp(`2001-${year}`))).toBeInTheDocument();
        expect(screen.getByText(/by Thorsten Rinne and the phpMyFAQ Team/)).toBeInTheDocument();
    });

    test('renders links to the main site', () => {
        render(<Footer />);
        expect(screen.getByRole('link', { name: 'Documentation' })).toHaveAttribute(
            'href',
            'https://www.phpmyfaq.de/documentation'
        );
        expect(screen.getByRole('link', { name: 'Security' })).toHaveAttribute(
            'href',
            'https://www.phpmyfaq.de/security'
        );
        expect(screen.getByRole('link', { name: 'Imprint' })).toHaveAttribute(
            'href',
            'https://www.phpmyfaq.de/imprint'
        );
        expect(screen.getByRole('link', { name: 'Privacy Notice' })).toHaveAttribute(
            'href',
            'https://www.phpmyfaq.de/privacy'
        );
    });

    test('renders social links with accessible names', () => {
        render(<Footer />);
        expect(screen.getByRole('link', { name: 'phpMyFAQ at Github' })).toHaveAttribute(
            'href',
            'https://github.com/thorsten/phpMyFAQ'
        );
        expect(screen.getByRole('link', { name: 'phpMyFAQ Discord Community' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Mail me!' })).toHaveAttribute('href', 'mailto:thorsten@phpmyfaq.de');
    });
});
