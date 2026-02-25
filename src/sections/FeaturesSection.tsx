import { motion } from 'framer-motion';
import {
    fadeUp,
    staggerFaster,
    hoverBorderGlow,
    reducedMotionVariants,
} from '../lib/motion';
import { RevealOnScroll } from '../components/motion/RevealOnScroll';
import { MaskRevealHeading } from '../components/motion/MaskRevealHeading';
import { useReducedMotion } from '../lib/useReducedMotion';

const features = [
    {
        title: 'EvoCoach',
        desc: 'AI-powered coaching that adapts to your goals and learning style. Practice roleplays, get real-time scoring, and accelerate growth.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <circle cx="14" cy="14" r="12" stroke="var(--accent1)" strokeWidth="2" />
                <path d="M10 14l3 3 5-5" stroke="var(--accent1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        tags: ['Roleplays', 'Scoring', 'Feedback'],
    },
    {
        title: 'EvoChat',
        desc: 'Intelligent conversations with deep contextual understanding. Draft, summarize, and prep in seconds with your AI copilot.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect x="3" y="5" width="22" height="16" rx="4" stroke="var(--accent1)" strokeWidth="2" />
                <path d="M8 12h12M8 16h8" stroke="var(--accent1)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            </svg>
        ),
        tags: ['Templates', 'Tone', 'Summarize'],
    },
    {
        title: 'Dashboard',
        desc: 'Real-time analytics and actionable insights at a glance. Track streaks, visualize progress, and benchmark against your team.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect x="4" y="16" width="4" height="8" rx="1" fill="var(--accent1)" opacity="0.4" />
                <rect x="10" y="10" width="4" height="14" rx="1" fill="var(--accent1)" opacity="0.6" />
                <rect x="16" y="6" width="4" height="18" rx="1" fill="var(--accent1)" opacity="0.8" />
                <rect x="22" y="12" width="4" height="12" rx="1" fill="var(--accent1)" />
            </svg>
        ),
        tags: ['Streaks', 'Reports', 'Benchmarks'],
    },
];

export function FeaturesSection() {
    const prefersReduced = useReducedMotion();
    const v = prefersReduced ? reducedMotionVariants().fadeUp : fadeUp;
    const stagger = prefersReduced ? reducedMotionVariants().staggerChildren : staggerFaster;

    return (
        <section
            id="features"
            className="relative overflow-hidden"
            style={{ paddingTop: 'var(--section-py)', paddingBottom: 'var(--section-py)' }}
        >
            {/* Background decorative elements */}
            {!prefersReduced && (
                <>
                    <div className="deco-orb deco-orb--accent1" style={{ width: 300, height: 300, top: '10%', right: '-5%' }} />
                    <div className="deco-orb deco-orb--accent2" style={{ width: 200, height: 200, bottom: '15%', left: '-3%', animationDelay: '-3s' }} />
                </>
            )}

            <div className="container text-center relative">
                <MaskRevealHeading
                    className="font-extrabold tracking-tight mb-4"
                    style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', letterSpacing: '-0.02em' }}
                >
                    Features
                </MaskRevealHeading>

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                >
                    <motion.p
                        className="text-ink/50 max-w-lg mx-auto mb-16"
                        style={{ fontSize: 'var(--text-lg)' }}
                        variants={v}
                    >
                        Everything you need to grow — intelligent, connected, and always evolving.
                    </motion.p>
                </motion.div>

                <RevealOnScroll
                    stagger
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {features.map((feat) => (
                        <motion.div
                            key={feat.title}
                            variants={v}
                            whileHover={prefersReduced ? undefined : hoverBorderGlow}
                            className="p-8 rounded-2xl border border-ink/10 bg-ink/[0.03]
                         hover:border-accent-1/40 transition-colors feature-card-glow relative text-left"
                        >
                            {/* Icon */}
                            <div className="mb-5 w-12 h-12 rounded-xl bg-accent-1/10 border border-accent-1/15 flex items-center justify-center">
                                {feat.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-accent-1 tracking-tight">
                                {feat.title}
                            </h3>
                            <p className="text-ink/50 text-sm leading-relaxed mb-5">{feat.desc}</p>
                            {/* Chip tags */}
                            <div className="flex flex-wrap gap-2">
                                {feat.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="hero-chip text-[0.7rem] px-3 py-1"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </RevealOnScroll>
            </div>
        </section>
    );
}
