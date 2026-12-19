import { useCallback, useSyncExternalStore } from 'react';

/**
 * Whether a CSS media query currently matches. Re-renders only when the
 * result changes (e.g. the window crosses a breakpoint), not on every resize.
 */
export const useMediaQuery = (query: string): boolean => {
    const subscribe = useCallback((onChange: () => void) => {
        const mql = window.matchMedia(query);
        mql.addEventListener('change', onChange);
        return () => mql.removeEventListener('change', onChange);
    }, [query]);

    return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
};
