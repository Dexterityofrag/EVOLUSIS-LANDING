import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../lib/useReducedMotion';
import { HeroProductStage } from '../components/HeroProductStage';
import {
    staggerChildren,
    fadeUp,
    reducedMotionVariants,
} from '../lib/motion';

/* ──────────────────────────────────────────────
   Hero Component
   ────────────────────────────────────────────── */

export function Hero() {
    const prefersReduced = useReducedMotion();
    const v = prefersReduced ? reducedMotionVariants().fadeUp : fadeUp;
    const stagger = prefersReduced
        ? reducedMotionVariants().staggerChildren
        : staggerChildren;

    /* ── Tab state ── */
    const [activeTab, setActiveTab] = useState(0);

    /* ── Parallax tilt state ── */
    const stageRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });

    const handleMouseMove = useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            if (prefersReduced) return;
            const el = stageRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const cx = (e.clientX - rect.left) / rect.width - 0.5;
            const cy = (e.clientY - rect.top) / rect.height - 0.5;
            setTilt({ x: cy * -5, y: cx * 5 });
        },
        [prefersReduced],
    );

    const handleMouseLeave = useCallback(() => {
        setTilt({ x: 0, y: 0 });
    }, []);

    return (
        <section
            id="hero"
            className="relative overflow-hidden"
            style={{ paddingTop: 'clamp(6rem, 12vh, 10rem)', paddingBottom: 'clamp(4rem, 8vh, 8rem)' }}
        >
            {/* Decorative floating rings */}
            {!prefersReduced && (
                <>
                    <div className="deco-ring deco-ring--1" />
                    <div className="deco-ring deco-ring--2" />
                    <div className="deco-ring deco-ring--3" />
                </>
            )}

            <motion.div
                className="container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
                variants={stagger}
                initial="hidden"
                animate="visible"
            >
                {/* ────────── Left column: Copy + CTAs ────────── */}
                <motion.div className="flex flex-col gap-6" variants={v}>
                    {/* Heading — hero scale */}
                    <motion.h1
                        className="font-black leading-[1.06] tracking-[-0.03em]"
                        style={{ fontSize: 'var(--text-hero)' }}
                        variants={v}
                    >
                        <span className="hero-keyword-underline">Evolve</span> your
                        <br />
                        workflow with{' '}
                        <span className="text-accent-1">AI</span>
                    </motion.h1>

                    <motion.p
                        className="text-ink/60 max-w-lg leading-relaxed"
                        style={{ fontSize: 'var(--text-lg)' }}
                        variants={v}
                    >
                        AI-powered coaching, intelligent chat, and actionable analytics —
                        all in one platform.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div className="flex flex-wrap gap-4 mt-2" variants={v}>
                        <motion.a
                            href="#cta"
                            className="hero-btn-primary"
                            whileHover={
                                prefersReduced
                                    ? undefined
                                    : {
                                        boxShadow: '0 0 28px 4px rgba(0,183,199,0.45)',
                                        transition: { duration: 0.25 },
                                    }
                            }
                            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                        >
                            Try now
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-2">
                                <path
                                    d="M3 8h10m0 0L9 4m4 4L9 12"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </motion.a>

                        <motion.a
                            href="#demo"
                            className="hero-btn-secondary"
                            whileHover={
                                prefersReduced
                                    ? undefined
                                    : {
                                        borderColor: 'var(--accent1)',
                                        transition: { duration: 0.25 },
                                    }
                            }
                            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mr-2">
                                <path d="M5.5 3.5l7 4.5-7 4.5V3.5z" fill="currentColor" />
                            </svg>
                            Watch demo
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* ────────── Right column: Product Stage ────────── */}
                <motion.div
                    ref={stageRef}
                    className="relative flex flex-col items-center"
                    variants={v}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    style={{
                        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                        transition: 'transform 0.15s ease-out',
                    }}
                >
                    <HeroProductStage
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
