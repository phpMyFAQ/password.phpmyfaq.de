import { getTheme, setTheme, subscribe } from './themeStore';

describe('themeStore', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    test('setTheme persists the choice and getTheme returns it', () => {
        setTheme('dark');
        expect(localStorage.getItem('theme')).toBe('dark');
        expect(getTheme()).toBe('dark');
    });

    test('subscribers are notified on change and not after unsubscribe', () => {
        const listener = vi.fn<() => void>();
        const unsubscribe = subscribe(listener);

        setTheme('light');
        expect(listener).toHaveBeenCalledTimes(1);

        unsubscribe();
        setTheme('dark');
        expect(listener).toHaveBeenCalledTimes(1);
    });
});
