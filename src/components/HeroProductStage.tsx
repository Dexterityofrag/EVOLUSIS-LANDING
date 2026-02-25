import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../lib/useTheme';
import { useReducedMotion } from '../lib/useReducedMotion';

/* ──────────────────────────────────────────────
   Tab data
   ────────────────────────────────────────────── */

interface TabData {
    id: string;
    label: string;
    state: string;
    cta: string;
    chips: string[];
}

const tabs: TabData[] = [
    {
        id: 'evo-chat',
        label: 'Evo Chat',
        state: 'Ask me anything…',
        cta: 'Start chatting',
        chips: ['Summarize my notes', 'Draft a reply', 'Explain this code'],
    },
    {
        id: 'evo-voice',
        label: 'Evo Voice Coach',
        state: 'Enable your voice',
        cta: 'Begin session',
        chips: ['Pace analysis', 'Filler-word alert', 'Tone feedback'],
    },
];

/* ──────────────────────────────────────────────
   Progress Ring sub-component
   ────────────────────────────────────────────── */

function ProgressRing({ progress, animate }: { progress: number; animate: boolean }) {
    const r = 20;
    const circumference = 2 * Math.PI * r;
    return (
        <svg width="56" height="56" viewBox="0 0 56 56">
            <circle
                cx="28" cy="28" r={r}
                fill="none"
                stroke="var(--accent1)"
                strokeWidth="3"
                opacity={0.12}
            />
            <motion.circle
                cx="28" cy="28" r={r}
                fill="none"
                stroke="var(--accent1)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference}
                animate={animate ? { strokeDashoffset: circumference * (1 - progress) } : {}}
                transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
                style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
            />
            <text
                x="28" y="29"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="var(--accent1)"
                fontSize="11"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
            >
                {Math.round(progress * 100)}%
            </text>
        </svg>
    );
}

/* ──────────────────────────────────────────────
   Main Product Stage Component
   ────────────────────────────────────────────── */

interface HeroProductStageProps {
    activeTab: number;
    onTabChange: (i: number) => void;
}

export function HeroProductStage({ activeTab, onTabChange }: HeroProductStageProps) {
    const { isDark } = useTheme();
    const reduced = useReducedMotion();
    const tab = tabs[activeTab];

    /* ── Specular sweep state ── */
    const [specX, setSpecX] = useState(50);

    const handleMouseMove = useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            if (reduced) return;
            const rect = e.currentTarget.getBoundingClientRect();
            setSpecX(((e.clientX - rect.left) / rect.width) * 100);
        },
        [reduced],
    );

    const handleMouseLeave = useCallback(() => setSpecX(50), []);

    return (
        <div
            className="hero-stage-v2"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Specular sweep */}
            <div
                className="hero-stage-v2__specular"
                style={{ backgroundPosition: `${specX}% 0` }}
            />

            {/* ── Tab bar with sliding indicator ── */}
            <div className="stage-tabs">
                <div className="stage-tabs__track">
                    {tabs.map((t, i) => (
                        <button
                            key={t.id}
                            type="button"
                            className={`stage-tabs__btn${activeTab === i ? ' stage-tabs__btn--active' : ''}`}
                            onClick={() => onTabChange(i)}
                        >
                            {t.label}
                        </button>
                    ))}
                    {/* Sliding pill indicator */}
                    <motion.div
                        className="stage-tabs__pill"
                        animate={{ x: `${activeTab * 100}%` }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                </div>
            </div>

            {/* ── Main panel area ── */}
            <div className={`stage-panel ${isDark ? 'stage-panel--dark' : ''}`}>
                {/* Ambient decorative shapes */}
                {!reduced && (
                    <>
                        <div className="stage-ambient-circle stage-ambient-circle--1" />
                        <div className="stage-ambient-circle stage-ambient-circle--2" />
                        <div className="stage-ambient-circle stage-ambient-circle--3" />
                    </>
                )}

                {/* Progress ring — top right */}
                <div className="stage-ring">
                    <ProgressRing progress={0.72} animate={true} />
                </div>

                {/* Centered state content with crossfade */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={tab.id}
                        className="stage-center"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {/* Status icon */}
                        <div className="stage-status-icon">
                            {activeTab === 0 ? (
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                                    <rect x="4" y="6" width="24" height="20" rx="4"
                                        stroke="var(--accent1)" strokeWidth="2" />
                                    <path d="M4 12h24" stroke="var(--accent1)" strokeWidth="2" opacity="0.4" />
                                    <circle cx="9" cy="9" r="1.5" fill="var(--accent1)" opacity="0.6" />
                                    <circle cx="14" cy="9" r="1.5" fill="var(--accent1)" opacity="0.4" />
                                    <rect x="8" y="16" width="16" height="2" rx="1" fill="var(--accent1)" opacity="0.3" />
                                    <rect x="8" y="20" width="10" height="2" rx="1" fill="var(--accent1)" opacity="0.2" />
                                </svg>
                            ) : (
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                                    <circle cx="16" cy="16" r="11" stroke="var(--accent1)" strokeWidth="2" />
                                    <circle cx="16" cy="16" r="5" fill="var(--accent1)" opacity="0.2" />
                                    <circle cx="16" cy="16" r="2" fill="var(--accent1)" />
                                    {!reduced && (
                                        <motion.circle
                                            cx="16" cy="16" r="8"
                                            fill="none"
                                            stroke="var(--accent1)"
                                            strokeWidth="1"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: [0, 0.4, 0], scale: [0.8, 1.2, 1.4] }}
                                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                                        />
                                    )}
                                </svg>
                            )}
                        </div>

                        <p className="stage-state-text">{tab.state}</p>

                        {/* Primary pill button */}
                        <motion.button
                            type="button"
                            className="stage-cta-pill"
                            whileHover={reduced ? undefined : { scale: 1.04, boxShadow: '0 0 20px 4px rgba(0,183,199,0.35)' }}
                            whileTap={reduced ? undefined : { scale: 0.97 }}
                        >
                            {tab.cta}
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="ml-1.5">
                                <path d="M3 8h10m0 0L9 4m4 4L9 12"
                                    stroke="currentColor" strokeWidth="1.5"
                                    strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </motion.button>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* ── Chips row ── */}
            <div className="stage-chips">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={tab.id + '-chips'}
                        className="stage-chips__inner"
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={{
                            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
                            hidden: {},
                        }}
                    >
                        {tab.chips.map((chip, i) => (
                            <motion.span
                                key={chip}
                                className="hero-chip"
                                variants={{
                                    hidden: { opacity: 0, y: 10, scale: 0.9 },
                                    visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 120, damping: 14, delay: i * 0.08 } },
                                }}
                            >
                                {chip}
                            </motion.span>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
