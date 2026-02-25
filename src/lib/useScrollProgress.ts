import { type RefObject } from 'react';
import {
    useScroll,
    useTransform,
    type MotionValue,
} from 'framer-motion';

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset'];

interface ScrollProgressOptions {
    /** Ref to the scroll container / target element */
    target: RefObject<HTMLElement | null>;
    /** Scroll offset config — defaults to ["start end", "end start"] */
    offset?: ScrollOffset;
    /** Output range to map scrollYProgress onto (default [0, 1]) */
    outputRange?: [number, number];
}

interface ScrollProgressResult {
    /** Raw 0 → 1 progress through the target element */
    scrollYProgress: MotionValue<number>;
    /** Mapped motion value using the provided outputRange */
    mapped: MotionValue<number>;
}

/**
 * Hook wrapping Framer Motion `useScroll` + `useTransform`.
 *
 * ```tsx
 * const ref = useRef<HTMLDivElement>(null);
 * const { scrollYProgress, mapped } = useScrollProgress({
 *   target: ref,
 *   outputRange: [0, 100],
 * });
 * ```
 */
export function useScrollProgress({
    target,
    offset = ['start end', 'end start'],
    outputRange = [0, 1],
}: ScrollProgressOptions): ScrollProgressResult {
    const { scrollYProgress } = useScroll({
        target,
        offset,
    });

    const mapped = useTransform(scrollYProgress, [0, 1], outputRange);

    return { scrollYProgress, mapped };
}
