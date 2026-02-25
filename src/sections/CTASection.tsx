import { motion } from 'framer-motion';
import { fadeUp, staggerFaster, reducedMotionVariants } from '../lib/motion';
import { RevealOnScroll } from '../components/motion/RevealOnScroll';
import { MaskRevealHeading } from '../components/motion/MaskRevealHeading';
import { useReducedMotion } from '../lib/useReducedMotion';

export function CTASection() {
    const prefersReduced = useReducedMotion();
    const v = prefersReduced ? reducedMotionVariants().fadeUp : fadeUp;

    return (
        <section
            id="cta"
            className="relative overflow-hidden"
            style={{ paddingTop: 'var(--section-py)', paddingBottom: 'var(--section-py)' }}
        >
            {/* Background decorative elements */}
            {!prefersReduced && (
                <>
                    <div className="cta-radial-glow" />
                    <div className="cta-ring cta-ring--1" />
                    <div className="cta-ring cta-ring--2" />
                    <div className="cta-ring cta-ring--3" />
                </>
            )}

            <RevealOnScroll className="container max-w-2xl mx-auto text-center relative">
                <MaskRevealHeading
                    className="font-extrabold tracking-tight mb-4"
                    style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', letterSpacing: '-0.02em' }}
                >
                    Ready to <span className="text-accent-1">Evolve</span>?
                </MaskRevealHeading>

                <motion.div
                    variants={staggerFaster}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <motion.p
                        className="text-ink/50 max-w-md mx-auto mb-8"
                        style={{ fontSize: 'var(--text-lg)' }}
                        variants={v}
                    >
                        Join the waitlist and be the first to experience EVOLUSIS.
                    </motion.p>
                </motion.div>

                <motion.a
                    href="#"
                    className={`inline-flex px-8 py-3.5 rounded-xl font-bold
                     bg-accent-1 text-bg hover:opacity-90 transition-opacity ${prefersReduced ? '' : 'btn-idle-glow'}`}
                    style={{ fontSize: 'var(--text-base)' }}
                    variants={v}
                    whileHover={
                        prefersReduced
                            ? undefined
                            : {
                                y: -4,
                                scale: 1.03,
                                boxShadow: '0 0 32px 6px rgba(0,183,199,0.5)',
                                transition: { type: 'spring', stiffness: 300, damping: 20 },
                            }
                    }
                    whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                >
                    Join Waitlist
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
            </RevealOnScroll>
        </section>
    );
}
