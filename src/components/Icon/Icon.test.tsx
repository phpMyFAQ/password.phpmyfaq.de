import { render, screen } from '@testing-library/react';
import { Icon } from './Icon';

describe('Icon Component', () => {
    test('is hidden from assistive technology without a label', () => {
        const { container } = render(<Icon name="brand-github" />);
        const svg = container.querySelector('svg')!;
        expect(svg).toHaveAttribute('aria-hidden', 'true');
    });

    test('exposes the label as an accessible image', () => {
        render(<Icon name="heart" label="love" />);
        expect(screen.getByRole('img', { name: 'love' })).toBeInTheDocument();
    });
});
