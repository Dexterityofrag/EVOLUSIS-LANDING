import { type ReactNode, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { maskReveal, viewportOnce, reducedMotionVariants } from '../../lib/motion';
import { useReducedMotion } from '../../lib/useReducedMotion';

interface MaskRevealHeadingProps {
    /** Heading content */
    children: ReactNode;
    /** Heading level (default: h2) */
    as?: 'h1' | 'h2' | 'h3';
    /** Extra class names */
    className?: string;
    /** Inline style */
    style?: CSSProperties;
    /** Show evo pulse marker (default: true for h2) */
    pulseMarker?: boolean;
}

/**
 * Cinematic heading that reveals via a clip-path wipe animation
 * when it enters the viewport, with optional Evo pulse marker dot.
 */
export function MaskRevealHeading({
    children,
    as = 'h2',
    className = '',
    style,
    pulseMarker,
}: MaskRevealHeadingProps) {
    const prefersReduced = useReducedMotion();
    const variant = prefersReduced ? reducedMotionVariants().maskReveal : maskReveal;
    const showMarker = pulseMarker ?? (as === 'h2'); // default true for h2

    const Component =
        as === 'h1' ? motion.h1 : as === 'h3' ? motion.h3 : motion.h2;

    return (
        <Component
            className={className}
            style={style}
            variants={variant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
        >
            {showMarker && !prefersReduced ? (
                <span className="evo-pulse-marker">{children}</span>
            ) : (
                children
            )}
        </Component>
    );
}
