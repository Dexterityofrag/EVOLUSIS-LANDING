import { motion } from 'framer-motion';
import { fadeUp, hoverLift, reducedMotionVariants } from '../lib/motion';
import { MaskRevealHeading } from '../components/motion/MaskRevealHeading';
import { useReducedMotion } from '../lib/useReducedMotion';

export function HeroSection() {
    const prefersReduced = useReducedMotion();
    const v = prefersReduced ? reducedMotionVariants().fadeUp : fadeUp;

    return (
        <section
            id="hero"
            className="relative min-h-[80vh] flex items-center justify-center px-6"
        >
            <motion.div
                className="max-w-3xl text-center"
                variants={v}
                initial="hidden"
                animate="visible"
            >
                <MaskRevealHeading
                    as="h1"
                    className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
                >
                    Evolve with{' '}
                    <span className="text-accent-1">EVOLUSIS</span>
                </MaskRevealHeading>

                <motion.p
                    className="text-lg md:text-xl text-ink/60 max-w-xl mx-auto mb-8"
                    variants={v}
                >
                    AI-powered coaching, intelligent chat, and actionable analytics — all
                    in one platform.
                </motion.p>

                <motion.a
                    href="#cta"
                    className="inline-flex px-8 py-3 rounded-xl text-base font-semibold
                     bg-accent-1 text-bg hover:opacity-90 transition-opacity"
                    variants={v}
                    whileHover={prefersReduced ? undefined : hoverLift}
                >
                    Get Early Access
                </motion.a>
            </motion.div>
        </section>
    );
}
