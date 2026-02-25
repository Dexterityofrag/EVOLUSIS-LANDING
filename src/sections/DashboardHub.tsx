import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MaskRevealHeading } from '../components/motion/MaskRevealHeading';
import { useReducedMotion } from '../lib/useReducedMotion';
import {
    staggerChildren,
    fadeUp,
    reducedMotionVariants,
    viewportOnce,
} from '../lib/motion';
import { TodaysFocusCard, StreakCard, WeeklyActivityCard, BenchmarkCard } from '../components/DashboardCards';
import { PremiumChart } from '../components/PremiumChart';

/* ──────────────────────────────────────────────
   Dashboard Hub Section — Card Replicas
   ────────────────────────────────────────────── */

export function DashboardHub() {
    const sectionRef = useRef<HTMLElement>(null);
    const inView = useInView(sectionRef, { once: true, amount: 0.15 });
    const prefersReduced = useReducedMotion();

    const parentVariant = prefersReduced
        ? reducedMotionVariants().staggerChildren
        : staggerChildren;

    const childVariant = prefersReduced
        ? reducedMotionVariants().fadeUp
        : fadeUp;

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden"
            id="dashboard-hub"
            aria-labelledby="dash-heading"
            style={{ paddingTop: 'var(--section-py)', paddingBottom: 'var(--section-py)' }}
        >
            {/* Background decorative elements */}
            {!prefersReduced && (
                <>
                    <div className="deco-orb deco-orb--accent1" style={{ width: 280, height: 280, top: '-8%', right: '-5%', animationDelay: '-2s' }} />
                    <div className="deco-orb deco-orb--accent2" style={{ width: 200, height: 200, bottom: '-5%', left: '-3%', animationDelay: '-5s' }} />
                </>
            )}

            <div className="container relative">
                {/* Heading */}
                <div className="text-center mb-12">
                    <MaskRevealHeading className="dash-heading__title">
                        Dashboard Hub
                    </MaskRevealHeading>
                    <motion.p
                        className="text-ink/55 max-w-xl mx-auto mt-3"
                        style={{ fontSize: 'var(--text-lg)' }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                    >
                        Your command center — track streaks, crush tasks, and watch
                        your growth unfold in real time.
                    </motion.p>
                </div>

                {/* Card Collage Grid */}
                <motion.div
                    className="dash-collage-grid"
                    variants={parentVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    <motion.div className="dash-collage-grid__item dash-collage-grid__item--focus" variants={childVariant}>
                        <TodaysFocusCard />
                    </motion.div>
                    <motion.div className="dash-collage-grid__item dash-collage-grid__item--streak" variants={childVariant}>
                        <StreakCard />
                    </motion.div>
                    <motion.div className="dash-collage-grid__item dash-collage-grid__item--chart" variants={childVariant}>
                        <div className="dash-card">
                            <div className="dash-card__header">
                                <h3 className="dash-card__title">Performance Trend</h3>
                            </div>
                            <PremiumChart />
                        </div>
                    </motion.div>
                    <motion.div className="dash-collage-grid__item dash-collage-grid__item--activity" variants={childVariant}>
                        <WeeklyActivityCard />
                    </motion.div>
                    <motion.div className="dash-collage-grid__item dash-collage-grid__item--bench" variants={childVariant}>
                        <BenchmarkCard />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
