import { type ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';
import {
    fadeUp,
    staggerChildren,
    viewportOnce,
    reducedMotionVariants,
} from '../../lib/motion';
import { useReducedMotion } from '../../lib/useReducedMotion';

interface RevealOnScrollProps {
    children: ReactNode;
    /** Override the default fadeUp variant */
    variant?: Variants;
    /** Wrap children in a stagger parent */
    stagger?: boolean;
    /** Element tag name for the wrapper */
    as?: 'div' | 'section' | 'ul';
    /** Extra class names */
    className?: string;
}

/**
 * Viewport-triggered reveal wrapper.
 *
 * ```tsx
 * <RevealOnScroll stagger>
 *   <motion.div variants={fadeUp}>…</motion.div>
 *   <motion.div variants={fadeUp}>…</motion.div>
 * </RevealOnScroll>
 * ```
 */
export function RevealOnScroll({
    children,
    variant,
    stagger = false,
    as = 'div',
    className,
}: RevealOnScrollProps) {
    const prefersReduced = useReducedMotion();
    const reduced = reducedMotionVariants();

    // Pick the right set of variants
    const parentVariant = stagger
        ? prefersReduced
            ? reduced.staggerChildren
            : staggerChildren
        : undefined;

    const childVariant = variant
        ? variant
        : prefersReduced
            ? reduced.fadeUp
            : fadeUp;

    // If stagger mode, the parent carries staggerChildren and
    // each direct child should have its own variants.
    // If non-stagger, we apply the variant directly to the wrapper.
    const resolvedVariant = stagger ? parentVariant : childVariant;

    const Component = motion[as] as typeof motion.div;

    return (
        <Component
            className={className}
            variants={resolvedVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
        >
            {children}
        </Component>
    );
}
