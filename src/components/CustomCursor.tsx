import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { useTheme } from '../lib/useTheme';
import { useReducedMotion } from '../lib/useReducedMotion';

const CURSOR_SIZE = 12;
const CURSOR_SIZE_HOVER = 40;

const springConfig = { stiffness: 500, damping: 28, mass: 0.5 };

function isTouchDevice() {
    if (typeof window === 'undefined') return true;
    return (
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0
    );
}

const INTERACTIVE_SELECTOR =
    'a, button, [role="button"], input[type="submit"], .card, [data-cursor-label]';

export function CustomCursor() {
    const prefersReduced = useReducedMotion();
    const { isDark } = useTheme();
    const [isTouch, setIsTouch] = useState(isTouchDevice);
    const [isHovering, setIsHovering] = useState(false);
    const [cursorLabel, setCursorLabel] = useState<string | null>(null);
    const cursorRef = useRef<HTMLDivElement>(null);

    // Raw mouse position
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    // Smoothed spring values
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Track mouse position
    useEffect(() => {
        if (isTouch || prefersReduced) return;

        const handleMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        window.addEventListener('mousemove', handleMove, { passive: true });
        return () => window.removeEventListener('mousemove', handleMove);
    }, [isTouch, prefersReduced, mouseX, mouseY]);

    // Detect touch mid-session
    useEffect(() => {
        const handlePointerDown = (e: PointerEvent) => {
            if (e.pointerType === 'touch') {
                setIsTouch(true);
            }
        };
        window.addEventListener('pointerdown', handlePointerDown, { passive: true });
        return () => window.removeEventListener('pointerdown', handlePointerDown);
    }, []);

    // Hover detection on interactive elements
    const handleEnter = useCallback((e: Event) => {
        setIsHovering(true);
        const target = e.target as HTMLElement;
        const label = target.closest<HTMLElement>('[data-cursor-label]')?.dataset
            .cursorLabel;
        if (label) setCursorLabel(label);
    }, []);

    const handleLeave = useCallback(() => {
        setIsHovering(false);
        setCursorLabel(null);
    }, []);

    useEffect(() => {
        if (isTouch || prefersReduced) return;

        const interactiveEls = document.querySelectorAll(INTERACTIVE_SELECTOR);
        interactiveEls.forEach((el) => {
            el.addEventListener('mouseenter', handleEnter);
            el.addEventListener('mouseleave', handleLeave);
        });

        // MutationObserver to catch dynamically added elements
        const observer = new MutationObserver(() => {
            const newEls = document.querySelectorAll(INTERACTIVE_SELECTOR);
            newEls.forEach((el) => {
                el.addEventListener('mouseenter', handleEnter);
                el.addEventListener('mouseleave', handleLeave);
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            interactiveEls.forEach((el) => {
                el.removeEventListener('mouseenter', handleEnter);
                el.removeEventListener('mouseleave', handleLeave);
            });
            observer.disconnect();
        };
    }, [isTouch, prefersReduced, handleEnter, handleLeave]);

    // Don't render on touch or reduced motion
    if (isTouch || prefersReduced) return null;

    const accentColor = isDark ? '#7CFFE6' : '#00B7C7';
    const currentSize = isHovering ? CURSOR_SIZE_HOVER : CURSOR_SIZE;

    return (
        <>
            {/* Main cursor dot */}
            <motion.div
                ref={cursorRef}
                className="custom-cursor"
                style={{
                    x: springX,
                    y: springY,
                    width: currentSize,
                    height: currentSize,
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    pointerEvents: 'none',
                    zIndex: 9999,
                    borderRadius: '50%',
                    translateX: '-50%',
                    translateY: '-50%',
                    backgroundColor: isHovering ? 'transparent' : accentColor,
                    border: isHovering ? `2px solid ${accentColor}` : 'none',
                    boxShadow: isHovering
                        ? `0 0 20px 4px ${accentColor}50, 0 0 40px 8px ${accentColor}25`
                        : `0 0 8px 2px ${accentColor}30`,
                    transition:
                        'width 0.3s cubic-bezier(0.22,1,0.36,1), height 0.3s cubic-bezier(0.22,1,0.36,1), background-color 0.3s ease, border 0.3s ease, box-shadow 0.3s ease',
                }}
            />

            {/* Micro label */}
            <AnimatePresence>
                {cursorLabel && (
                    <motion.div
                        className="custom-cursor-label"
                        initial={{ opacity: 0, y: 4, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.8 }}
                        transition={{ duration: 0.15 }}
                        style={{
                            x: springX,
                            y: springY,
                            position: 'fixed',
                            top: CURSOR_SIZE_HOVER / 2 + 8,
                            left: 0,
                            pointerEvents: 'none',
                            zIndex: 9999,
                            translateX: '-50%',
                            fontSize: '11px',
                            fontWeight: 600,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            color: accentColor,
                            whiteSpace: 'nowrap',
                            textShadow: `0 0 8px ${accentColor}40`,
                        }}
                    >
                        {cursorLabel}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
