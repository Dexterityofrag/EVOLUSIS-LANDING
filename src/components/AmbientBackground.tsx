import { useReducedMotion } from '../lib/useReducedMotion';
import { useTheme } from '../lib/useTheme';

/**
 * Always-on ambient background layer.
 *
 * Light: soft gradient bloom drift + subtle noise overlay.
 * Dark:  aurora-like bloom drift + tiny star/noise grain.
 *
 * GPU-friendly — transform + opacity only.
 * Reduced motion disables/pauses all animations.
 */
export function AmbientBackground() {
    const prefersReduced = useReducedMotion();
    const { isDark } = useTheme();

    return (
        <div
            className={`ambient-bg ${prefersReduced ? 'ambient-bg--static' : ''}`}
            aria-hidden="true"
        >
            {/* Blob 1 */}
            <div className={`ambient-blob ambient-blob--1 ${isDark ? 'ambient-blob--dark' : ''}`} />
            {/* Blob 2 */}
            <div className={`ambient-blob ambient-blob--2 ${isDark ? 'ambient-blob--dark' : ''}`} />
            {/* Blob 3 (dark-only aurora arc) */}
            {isDark && (
                <div className="ambient-blob ambient-blob--3 ambient-blob--dark" />
            )}
            {/* Noise/grain overlay */}
            <div className={`ambient-noise ${isDark ? 'ambient-noise--dark' : ''}`} />
        </div>
    );
}
