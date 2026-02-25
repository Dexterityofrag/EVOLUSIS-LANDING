/**
 * Centralized motion system — animation variants, transitions & presets.
 *
 * Performance rules:
 *  - All main animations use transform + opacity only (GPU composited)
 *  - boxShadow for glow instead of filter: drop-shadow
 *  - viewport.once = true by default so reveals fire once
 */

import type { Variants, Transition } from 'framer-motion';

/* ─────────────────────────────────────────────
   Shared transitions
   ───────────────────────────────────────────── */

export const springTransition: Transition = {
    type: 'spring',
    stiffness: 80,
    damping: 18,
};

export const smoothTransition: Transition = {
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1], // custom cubic-bezier (ease-out expo)
};

/* ─────────────────────────────────────────────
   Reveal variants
   ───────────────────────────────────────────── */

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: springTransition,
    },
};

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

export const staggerChildren: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
        },
    },
};

export const staggerFaster: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.06,
            delayChildren: 0.05,
        },
    },
};

export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { type: 'spring', stiffness: 120, damping: 16 },
    },
};

export const slideFromLeft: Variants = {
    hidden: { opacity: 0, x: -60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: springTransition,
    },
};

export const slideFromRight: Variants = {
    hidden: { opacity: 0, x: 60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: springTransition,
    },
};

/**
 * Mask reveal via clipPath — wipes text into view from left.
 * Use with `whileInView` on headings.
 */
export const maskReveal: Variants = {
    hidden: {
        clipPath: 'inset(0 100% 0 0)',
        opacity: 0,
    },
    visible: {
        clipPath: 'inset(0 0% 0 0)',
        opacity: 1,
        transition: {
            clipPath: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.4 },
        },
    },
};

/* ─────────────────────────────────────────────
   Hover presets
   ───────────────────────────────────────────── */

/** Lift card up with subtle scale on hover */
export const hoverLift = {
    y: -4,
    scale: 1.02,
    transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
};

/** Glow border on hover using boxShadow (GPU-friendly, no filter) */
export const hoverGlow = {
    boxShadow: '0 0 20px 2px rgba(0, 183, 199, 0.35)',
    transition: { duration: 0.3 },
};

/** Border glow + lift combo for cards */
export const hoverBorderGlow = {
    y: -6,
    scale: 1.025,
    boxShadow: '0 0 24px 3px rgba(0, 183, 199, 0.3), 0 8px 32px rgba(0,0,0,0.1)',
    transition: { type: 'spring' as const, stiffness: 250, damping: 20 },
};

/** Press feedback */
export const tapShrink = {
    scale: 0.96,
    transition: { duration: 0.1 },
};

/* ─────────────────────────────────────────────
   Viewport defaults
   ───────────────────────────────────────────── */

export const viewportOnce = { once: true, amount: 0.3 } as const;

/* ─────────────────────────────────────────────
   Reduced-motion fallbacks
   ───────────────────────────────────────────── */

/**
 * Returns cut-down variants that only do minimal opacity fades
 * when the user has `prefers-reduced-motion: reduce` enabled.
 */
export function reducedMotionVariants(): {
    fadeUp: Variants;
    fadeIn: Variants;
    staggerChildren: Variants;
    maskReveal: Variants;
} {
    const minimalFade: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.3 } },
    };

    return {
        fadeUp: minimalFade,
        fadeIn: minimalFade,
        staggerChildren: {
            hidden: {},
            visible: { transition: { staggerChildren: 0.05 } },
        },
        maskReveal: minimalFade,
    };
}
