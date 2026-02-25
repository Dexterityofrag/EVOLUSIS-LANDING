import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface ScrollChapterProps {
    /** Sticky visual panel content */
    visual: ReactNode | ((progress: MotionValue<number>) => ReactNode);
    /** Scrolling narrative content */
    children: ReactNode;
    /** Extra class for the outer wrapper */
    className?: string;
    /** Which side the visual sits on (default: left) */
    visualSide?: 'left' | 'right';
}

/**
 * Scroll-chapter component: pins a visual panel on one side while
 * narrative content scrolls on the other. Exposes scroll progress
 * to animate overlays via a render-prop on the `visual` prop.
 *
 * ```tsx
 * <ScrollChapter
 *   visual={(progress) => (
 *     <motion.div style={{ opacity: progress }}>
 *       <img src="/hero.png" />
 *     </motion.div>
 *   )}
 * >
 *   <div>Step 1 …</div>
 *   <div>Step 2 …</div>
 * </ScrollChapter>
 * ```
 */
export function ScrollChapter({
    visual,
    children,
    className = '',
    visualSide = 'left',
}: ScrollChapterProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    // Map raw 0..1 to a usable 0..1 for child animations
    const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

    const visualContent =
        typeof visual === 'function' ? visual(progress) : visual;

    const isLeft = visualSide === 'left';

    return (
        <div
            ref={containerRef}
            className={`scroll-chapter ${className}`}
        >
            {/* Visual — sticky panel */}
            <div
                className={`scroll-chapter__visual ${isLeft ? 'order-1' : 'order-2 md:order-2'}`}
            >
                {visualContent}
            </div>

            {/* Narrative — scrollable */}
            <div
                className={`scroll-chapter__narrative ${isLeft ? 'order-2' : 'order-1 md:order-1'}`}
            >
                {children}
            </div>

            {/* Progress indicator bar */}
            <motion.div
                className="scroll-chapter__progress"
                style={{ scaleY: scrollYProgress }}
            />
        </div>
    );
}
