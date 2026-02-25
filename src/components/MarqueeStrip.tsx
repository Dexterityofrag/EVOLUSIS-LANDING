import { useReducedMotion } from '../lib/useReducedMotion';

const phrases = [
    'Real conversation practice',
    'Instant feedback',
    'Progress tracking',
    'Team accountability',
    'Confidence every day',
    'AI-powered coaching',
    'Communication mastery',
];

function MarqueeContent() {
    return (
        <span className="marquee-content" aria-hidden="true">
            {phrases.map((phrase, i) => (
                <span key={i}>
                    <span className="marquee-phrase">{phrase}</span>
                    <span className="marquee-dot" aria-hidden="true">·</span>
                </span>
            ))}
        </span>
    );
}

export function MarqueeStrip() {
    const prefersReduced = useReducedMotion();

    return (
        <section className="marquee-strip" aria-label="Key benefits">
            {/* Accessible static text for screen readers */}
            <span className="sr-only">
                {phrases.join('. ')}.
            </span>

            <div
                className={`marquee-track ${prefersReduced ? 'marquee-static' : ''}`}
            >
                {/* Three copies for seamless loop */}
                <MarqueeContent />
                <MarqueeContent />
                <MarqueeContent />
            </div>
        </section>
    );
}
