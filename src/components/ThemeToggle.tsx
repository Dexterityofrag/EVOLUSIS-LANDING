import { motion } from 'framer-motion';
import { useTheme } from '../lib/useTheme';

const springTransition = {
    type: 'spring' as const,
    stiffness: 500,
    damping: 30,
};

export function ThemeToggle() {
    const { isDark, toggle } = useTheme();

    return (
        <button
            onClick={toggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="theme-toggle-pill"
        >
            {/* Background icons (static, sit behind the knob) */}
            <span className="theme-toggle-icon theme-toggle-icon--sun" aria-hidden="true">
                {/* Sun */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
            </span>
            <span className="theme-toggle-icon theme-toggle-icon--moon" aria-hidden="true">
                {/* Moon */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
            </span>

            {/* Sliding knob */}
            <motion.span
                className="theme-toggle-knob"
                animate={{
                    x: isDark ? 24 : 0,
                }}
                transition={springTransition}
                aria-hidden="true"
            />
        </button>
    );
}
