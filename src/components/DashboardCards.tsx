import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useReducedMotion } from '../lib/useReducedMotion';

/* ──────────────────────────────────────────────
   Today's Focus Card
   ────────────────────────────────────────────── */

const tasks = [
    { label: 'Complete cold-call roleplay', done: true },
    { label: 'Review weekly coaching insights', done: false },
    { label: 'Practice elevator pitch', done: false },
];

export function TodaysFocusCard() {
    const reduced = useReducedMotion();
    return (
        <div className="dash-card dash-card--focus">
            <div className="dash-card__header">
                <h3 className="dash-card__title">Today's Focus</h3>
                <span className="dash-card__badge">3 tasks</span>
            </div>
            <div className="dash-card__body">
                {tasks.map((t, i) => (
                    <motion.div
                        key={i}
                        className={`focus-task ${t.done ? 'focus-task--done' : ''}`}
                        initial={reduced ? {} : { opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                    >
                        <div className={`focus-check ${t.done ? 'focus-check--done' : ''}`}>
                            {t.done && (
                                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                                    <path d="M2 6l3 3 5-5" stroke="var(--bg)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                        </div>
                        <span className="focus-task__label">{t.label}</span>
                    </motion.div>
                ))}
            </div>
            {/* Mini progress bar */}
            <div className="focus-progress">
                <div className="focus-progress__track">
                    <motion.div
                        className="focus-progress__fill"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 / 3 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                    />
                </div>
                <span className="focus-progress__text">1/3 complete</span>
            </div>
        </div>
    );
}

/* ──────────────────────────────────────────────
   Streak & Sessions Card
   ────────────────────────────────────────────── */

export function StreakCard() {
    return (
        <div className="dash-card dash-card--streak">
            <div className="dash-card__header">
                <h3 className="dash-card__title">Streak</h3>
            </div>
            <div className="streak-value">
                <span className="streak-number">12</span>
                <span className="streak-label">days</span>
            </div>
            <div className="streak-meta">
                <div className="streak-stat">
                    <span className="streak-stat__num">48</span>
                    <span className="streak-stat__label">Sessions</span>
                </div>
                <div className="streak-divider" />
                <div className="streak-stat">
                    <span className="streak-stat__num">6.2h</span>
                    <span className="streak-stat__label">Total</span>
                </div>
            </div>
            {/* Mini flame icon */}
            <div className="streak-flame" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C8 8 4 12 4 16a8 8 0 0016 0c0-4-4-8-8-14z"
                        fill="var(--highlight)" opacity="0.3" />
                    <path d="M12 8c-2 3-4 5-4 8a4 4 0 008 0c0-3-2-5-4-8z"
                        fill="var(--highlight)" opacity="0.6" />
                </svg>
            </div>
        </div>
    );
}

/* ──────────────────────────────────────────────
   Weekly Activity Chart Card
   ────────────────────────────────────────────── */

const barData = [
    { day: 'Mon', h: 0.6 },
    { day: 'Tue', h: 0.8 },
    { day: 'Wed', h: 0.45 },
    { day: 'Thu', h: 0.9 },
    { day: 'Fri', h: 0.7 },
    { day: 'Sat', h: 0.35 },
    { day: 'Sun', h: 0.5 },
];

export function WeeklyActivityCard() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.5 });
    const reduced = useReducedMotion();

    return (
        <div className="dash-card dash-card--activity" ref={ref}>
            <div className="dash-card__header">
                <h3 className="dash-card__title">Weekly Activity</h3>
                <span className="dash-card__badge">+23%</span>
            </div>
            <div className="activity-bars">
                {barData.map((d, i) => (
                    <div key={d.day} className="activity-bar-col">
                        <div className="activity-bar-track">
                            <motion.div
                                className="activity-bar-fill"
                                initial={{ scaleY: 0 }}
                                animate={inView ? { scaleY: d.h } : {}}
                                transition={reduced ? { duration: 0 } : { duration: 0.6, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                            />
                        </div>
                        <span className="activity-bar-label">{d.day}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ──────────────────────────────────────────────
   Company Benchmark Card
   ────────────────────────────────────────────── */

const benchmarks = [
    { label: 'Communication', you: 78, avg: 62 },
    { label: 'Confidence', you: 85, avg: 55 },
    { label: 'Engagement', you: 70, avg: 58 },
];

export function BenchmarkCard() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.5 });
    const reduced = useReducedMotion();

    return (
        <div className="dash-card dash-card--bench" ref={ref}>
            <div className="dash-card__header">
                <h3 className="dash-card__title">Company Benchmark</h3>
            </div>
            <div className="bench-rows">
                {benchmarks.map((b, i) => (
                    <div key={b.label} className="bench-row">
                        <span className="bench-row__label">{b.label}</span>
                        <div className="bench-row__bars">
                            <div className="bench-bar-track">
                                <motion.div
                                    className="bench-bar-you"
                                    initial={{ scaleX: 0 }}
                                    animate={inView ? { scaleX: b.you / 100 } : {}}
                                    transition={reduced ? { duration: 0 } : { duration: 0.7, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </div>
                            <div className="bench-bar-track">
                                <motion.div
                                    className="bench-bar-avg"
                                    initial={{ scaleX: 0 }}
                                    animate={inView ? { scaleX: b.avg / 100 } : {}}
                                    transition={reduced ? { duration: 0 } : { duration: 0.7, delay: 0.25 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </div>
                        </div>
                        <div className="bench-row__vals">
                            <span className="bench-val bench-val--you">{b.you}%</span>
                            <span className="bench-val bench-val--avg">{b.avg}%</span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="bench-legend">
                <span className="bench-legend__item bench-legend__item--you">You</span>
                <span className="bench-legend__item bench-legend__item--avg">Avg</span>
            </div>
        </div>
    );
}
