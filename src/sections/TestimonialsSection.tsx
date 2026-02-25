import { motion } from 'framer-motion';
import {
    fadeUp,
    staggerFaster,
    hoverBorderGlow,
    slideFromLeft,
    reducedMotionVariants,
} from '../lib/motion';
import { RevealOnScroll } from '../components/motion/RevealOnScroll';
import { MaskRevealHeading } from '../components/motion/MaskRevealHeading';
import { useReducedMotion } from '../lib/useReducedMotion';

const testimonials = [
    {
        quote: 'EVOLUSIS completely transformed how our team prepares for client calls. The coaching is eerily accurate.',
        name: 'Sarah K.',
        role: 'Sales Lead',
        initials: 'SK',
    },
    {
        quote: 'The dashboard alone saved us hours weekly. Everything we need is in one place — beautifully.',
        name: 'Marcus T.',
        role: 'Operations Manager',
        initials: 'MT',
    },
];

export function TestimonialsSection() {
    const prefersReduced = useReducedMotion();
    const v = prefersReduced ? reducedMotionVariants().fadeUp : fadeUp;
    const slideV = prefersReduced ? reducedMotionVariants().fadeUp : slideFromLeft;

    return (
        <section
            id="testimonials"
            className="relative overflow-hidden"
            style={{ paddingTop: 'var(--section-py)', paddingBottom: 'var(--section-py)' }}
        >
            {!prefersReduced && (
                <>
                    <div className="deco-orb deco-orb--accent2" style={{ width: 250, height: 250, top: '-5%', left: '50%', animationDelay: '-2s' }} />
                    <div className="deco-ring" style={{ width: 100, height: 100, bottom: '10%', right: '8%', animationDelay: '-1s' }} />
                </>
            )}

            <div className="container text-center relative">
                <MaskRevealHeading
                    className="font-extrabold tracking-tight mb-4"
                    style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', letterSpacing: '-0.02em' }}
                >
                    Testimonials
                </MaskRevealHeading>

                <motion.div
                    variants={staggerFaster}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <motion.p
                        className="text-ink/50 max-w-lg mx-auto mb-16"
                        style={{ fontSize: 'var(--text-lg)' }}
                        variants={v}
                    >
                        Hear from people who've already started evolving.
                    </motion.p>
                </motion.div>

                <RevealOnScroll
                    stagger
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
                >
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            variants={i === 0 ? slideV : v}
                            whileHover={prefersReduced ? undefined : hoverBorderGlow}
                            className="p-8 rounded-2xl border border-ink/10 bg-ink/[0.03] text-left relative feature-card-glow card-shimmer"
                        >
                            {/* Quote icon */}
                            <motion.span
                                className="quote-icon"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                            >
                                "
                            </motion.span>
                            <p className="text-ink/60 text-sm italic leading-relaxed mb-6 mt-6">
                                "{t.quote}"
                            </p>
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full bg-accent-1/15 border border-accent-1/20 flex items-center justify-center ${prefersReduced ? '' : 'icon-pulse'}`}>
                                    <span className="text-accent-1 text-xs font-bold">{t.initials}</span>
                                </div>
                                <div>
                                    <span className="text-sm font-semibold text-accent-2 block">{t.name}</span>
                                    <span className="text-xs text-ink/40">{t.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </RevealOnScroll>
            </div>
        </section>
    );
}
