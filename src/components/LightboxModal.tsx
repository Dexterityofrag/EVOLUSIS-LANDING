import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─────────────────────────────────────────────
   Reusable Lightbox Modal
   – smooth scale+opacity open/close
   – ESC and backdrop click to dismiss
   ───────────────────────────────────────────── */

interface LightboxModalProps {
    isOpen: boolean;
    onClose: () => void;
    imageSrc: string;
    label: string;
    bgPosition?: string;
    bgSize?: string;
}

const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
};

const modalVariants = {
    hidden: { opacity: 0, scale: 0.85, y: 30 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { type: 'spring' as const, stiffness: 260, damping: 25 },
    },
    exit: {
        opacity: 0,
        scale: 0.9,
        y: 20,
        transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
};

export function LightboxModal({
    isOpen,
    onClose,
    imageSrc,
    label,
    bgPosition = '50% 50%',
    bgSize = '100% auto',
}: LightboxModalProps) {
    /* ESC key handler */
    const handleKey = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        },
        [onClose],
    );

    useEffect(() => {
        if (!isOpen) return;
        document.addEventListener('keydown', handleKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleKey);
            document.body.style.overflow = '';
        };
    }, [isOpen, handleKey]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="lightbox-backdrop"
                    variants={backdropVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    onClick={onClose}
                    aria-modal="true"
                    role="dialog"
                    aria-label={`Expanded view of ${label}`}
                >
                    <motion.div
                        className="lightbox-content"
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="lightbox-close"
                            onClick={onClose}
                            aria-label="Close lightbox"
                        >
                            ✕
                        </button>

                        <div
                            className="lightbox-crop"
                            style={{
                                backgroundImage: `url(${imageSrc})`,
                                backgroundPosition: bgPosition,
                                backgroundSize: bgSize,
                            }}
                        />

                        <p className="lightbox-caption">{label}</p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
