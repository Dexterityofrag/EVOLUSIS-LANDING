import { motion, useInView, type MotionValue } from 'framer-motion';
import { ScrollChapter } from '../components/motion/ScrollChapter';
import { MaskRevealHeading } from '../components/motion/MaskRevealHeading';
import { fadeUp, staggerFaster, scaleIn, reducedMotionVariants } from '../lib/motion';
import { useReducedMotion } from '../lib/useReducedMotion';
import { useRef } from 'react';

const steps = [
    {
        title: 'Step 1 — Connect',
        desc: 'Set up your profile, invite your team, and connect your tools. EVOLUSIS adapts to your workflow from day one.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="var(--accent1)" strokeWidth="2" />
                <path d="M8 12h8M12 8v8" stroke="var(--accent1)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        title: 'Step 2 — Practice',
        desc: 'Engage in AI-powered roleplays, get instant feedback on your communication, and watch your scores climb.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M4 18l4-4 4 2 4-6 4 2" stroke="var(--accent1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        title: 'Step 3 — Grow',
        desc: 'Track your progress on the dashboard, benchmark against peers, and unlock achievements as you evolve.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.3L12 15.5 7.1 18l.9-5.3-4-3.9 5.5-.8L12 3z" stroke="var(--accent1)" strokeWidth="2" strokeLinejoin="round" />
            </svg>
        ),
    },
];

function StepCard({ step, index, reduced }: { step: typeof steps[0]; index: number; reduced: boolean }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.5 });
    const v = reduced ? reducedMotionVariants().fadeUp : fadeUp;

    return (
        <motion.div
            ref={ref}
            className="min-h-[50vh] flex items-center"
            variants={v}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
        >
            <div className="p-8 rounded-2xl border border-ink/10 bg-ink/[0.03] w-full feature-card-glow relative">
                {/* Icon */}
                <div className="w-10 h-10 rounded-lg bg-accent-1/10 border border-accent-1/15 flex items-center justify-center mb-4">
                    {step.icon}
                </div>
                <h3 className={`text-xl font-bold mb-3 text-accent-1 tracking-tight step-title-underline ${inView && !reduced ? 'step-title-underline--visible' : ''}`}>
                    {step.title}
                </h3>
                <p className="text-ink/60 leading-relaxed" style={{ fontSize: 'var(--text-base)' }}>
                    {step.desc}
                </p>
                {/* Chip-style step number */}
                <span className="hero-chip text-[0.65rem] px-2.5 py-0.5 mt-4 inline-block">
                    {`0${index + 1}`}
                </span>
            </div>
        </motion.div>
    );
}

export function ProductShowcase() {
    const prefersReduced = useReducedMotion();
    const v = prefersReduced ? reducedMotionVariants().fadeUp : fadeUp;
    const scaleV = prefersReduced ? reducedMotionVariants().fadeUp : scaleIn;

    return (
        <section
            id="product"
            className="bg-ink/[0.03] relative overflow-hidden"
            style={{ paddingTop: 'var(--section-py)', paddingBottom: 'var(--section-py)' }}
        >
            {/* Background decorative elements */}
            {!prefersReduced && (
                <>
                    <div className="deco-orb deco-orb--accent1" style={{ width: 250, height: 250, top: '5%', left: '-3%', animationDelay: '-1s' }} />
                    <div className="deco-orb deco-orb--accent2" style={{ width: 180, height: 180, bottom: '10%', right: '-2%', animationDelay: '-4s' }} />
                </>
            )}

            <div className="container relative">
                <div className="text-center mb-16">
                    <MaskRevealHeading
                        className="font-extrabold tracking-tight mb-4"
                        style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', letterSpacing: '-0.02em' }}
                    >
                        How It Works
                    </MaskRevealHeading>

                    <motion.div
                        variants={staggerFaster}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <motion.p
                            className="text-ink/50 max-w-lg mx-auto"
                            style={{ fontSize: 'var(--text-lg)' }}
                            variants={v}
                        >
                            Three simple steps to transform your communication.
                        </motion.p>
                    </motion.div>
                </div>

                <ScrollChapter
                    visual={(progress: MotionValue<number>) => (
                        <div className="w-full h-full flex items-center justify-center rounded-2xl border border-ink/10 bg-ink/[0.03] relative overflow-hidden">
                            <motion.div
                                className="text-center"
                                style={{ opacity: progress }}
                                variants={scaleV}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                <div className={`w-48 h-48 mx-auto rounded-3xl bg-gradient-to-br from-accent-1/20 to-accent-2/20 border border-accent-1/20 flex items-center justify-center mb-4 ${prefersReduced ? '' : 'icon-pulse'}`}>
                                    <span className="text-4xl font-black text-accent-1 tracking-tighter">E</span>
                                </div>
                                <p className="text-ink/40 text-sm font-medium">Product Preview</p>
                            </motion.div>
                        </div>
                    )}
                >
                    {steps.map((step, i) => (
                        <StepCard key={i} step={step} index={i} reduced={prefersReduced} />
                    ))}
                </ScrollChapter>
            </div>
        </section>
    );
}
