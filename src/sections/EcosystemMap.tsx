import { useRef, useState, useCallback, useEffect } from 'react';
import {
    motion,
    useInView,
    AnimatePresence,
} from 'framer-motion';
import { useReducedMotion } from '../lib/useReducedMotion';
import { MaskRevealHeading } from '../components/motion/MaskRevealHeading';

/* ─────────────────────────────────────────────
   Data
   ───────────────────────────────────────────── */

interface SubNode {
    label: string;
}

interface BranchNode {
    id: string;
    label: string;
    anchor: string;            // scroll-to section id
    bullets: [string, string]; // tooltip micro-card content
    thumbnail: string;         // public/ path to PNG
    subs: SubNode[];
}

const branches: BranchNode[] = [
    {
        id: 'evo-chat',
        label: 'Evo Chat',
        anchor: '#features',
        bullets: [
            'Context-aware AI for instant answers',
            'Draft, summarise, and prep in seconds',
        ],
        thumbnail: '/EvoChat/Desktop/Light/Home.png',
        subs: [
            { label: 'Templates' },
            { label: 'Tone' },
            { label: 'Meeting Prep' },
        ],
    },
    {
        id: 'evo-coach',
        label: 'Evo Voice Coach',
        anchor: '#product',
        bullets: [
            'Real-time roleplay practice scenarios',
            'Instant scoring & feedback loops',
        ],
        thumbnail: '/EvoCoach/Desktop/Light/Evo Coach Mobile Screen Design.png',
        subs: [
            { label: 'Roleplays' },
            { label: 'Scoring' },
            { label: 'Feedback Loops' },
        ],
    },
    {
        id: 'dashboard',
        label: 'Dashboard Hub',
        anchor: '#testimonials',
        bullets: [
            'Track streaks, tasks & achievements',
            'Visual reports for growth insights',
        ],
        thumbnail: '/Dashbard/Desktop/Desktop_Light.png',
        subs: [
            { label: 'Streaks' },
            { label: 'Tasks' },
            { label: 'Reports' },
            { label: 'Achievements' },
        ],
    },
];

/* ─────────────────────────────────────────────
   SVG coordinate helpers
   ───────────────────────────────────────────── */

const SVG_W = 1000;
const SVG_H = 620;
const CX = SVG_W / 2;
const CY = SVG_H / 2 - 20;
const CENTER_R = 48;
const BRANCH_R = 36;
const SUB_R = 18;

// Branch positions (left, top, right)
const branchPositions: { x: number; y: number }[] = [
    { x: 200, y: 180 },    // Evo Chat — top-left
    { x: 500, y: 80 },     // Evo Voice Coach — top-center
    { x: 800, y: 180 },    // Dashboard Hub — top-right
];

function getSubPositions(bx: number, by: number, count: number) {
    const positions: { x: number; y: number }[] = [];
    const spread = Math.min(count * 55, 200);
    const startX = bx - spread / 2;
    for (let i = 0; i < count; i++) {
        positions.push({
            x: startX + (spread / (count - 1 || 1)) * i,
            y: by + 100,
        });
    }
    return positions;
}

/* ─────────────────────────────────────────────
   Animated line component
   ───────────────────────────────────────────── */

function AnimatedLine({
    x1, y1, x2, y2,
    delay,
    inView,
    reduced,
}: {
    x1: number; y1: number; x2: number; y2: number;
    delay: number;
    inView: boolean;
    reduced: boolean;
}) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);

    return (
        <motion.line
            x1={x1} y1={y1} x2={x2} y2={y2}
            className="eco-line"
            strokeDasharray={len}
            initial={{ strokeDashoffset: reduced ? 0 : len, opacity: reduced ? 1 : 0 }}
            animate={
                inView
                    ? { strokeDashoffset: 0, opacity: 1 }
                    : reduced
                        ? { strokeDashoffset: 0, opacity: 1 }
                        : { strokeDashoffset: len, opacity: 0 }
            }
            transition={{
                strokeDashoffset: { duration: reduced ? 0 : 0.8, delay, ease: 'easeOut' },
                opacity: { duration: 0.2, delay },
            }}
        />
    );
}

/* ─────────────────────────────────────────────
   Node components
   ───────────────────────────────────────────── */

function CenterNode({ inView, reduced }: { inView: boolean; reduced: boolean }) {
    return (
        <motion.g
            initial={{ scale: reduced ? 1 : 0, opacity: reduced ? 1 : 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : reduced ? { scale: 1, opacity: 1 } : {}}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0 }}
            style={{ originX: `${CX}px`, originY: `${CY}px` }}
        >
            <circle
                cx={CX} cy={CY} r={CENTER_R}
                className="eco-center-circle"
            />
            <text
                x={CX} y={CY + 1}
                textAnchor="middle" dominantBaseline="central"
                className="eco-center-text"
            >
                Evo
            </text>
            {/* idle pulse ring */}
            <circle
                cx={CX} cy={CY} r={CENTER_R + 6}
                className="eco-center-pulse"
            />
        </motion.g>
    );
}

function BranchNodeEl({
    branch,
    pos,
    inView,
    reduced,
    delay,
    hoveredId,
    setHoveredId,
}: {
    branch: BranchNode;
    pos: { x: number; y: number };
    inView: boolean;
    reduced: boolean;
    delay: number;
    hoveredId: string | null;
    setHoveredId: (id: string | null) => void;
}) {
    const isHovered = hoveredId === branch.id;

    const handleClick = useCallback(() => {
        const el = document.querySelector(branch.anchor);
        el?.scrollIntoView({ behavior: 'smooth' });
    }, [branch.anchor]);

    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleClick();
            }
        },
        [handleClick],
    );

    return (
        <motion.g
            role="button"
            tabIndex={0}
            aria-label={`${branch.label} — click to navigate`}
            onMouseEnter={() => setHoveredId(branch.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(branch.id)}
            onBlur={() => setHoveredId(null)}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            className="eco-node"
            initial={{ scale: reduced ? 1 : 0, opacity: reduced ? 1 : 0 }}
            animate={
                inView
                    ? { scale: isHovered ? 1.1 : 1, opacity: 1 }
                    : reduced
                        ? { scale: 1, opacity: 1 }
                        : {}
            }
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay }}
            style={{ originX: `${pos.x}px`, originY: `${pos.y}px` }}
        >
            {/* node circle */}
            <circle cx={pos.x} cy={pos.y} r={BRANCH_R} className="eco-branch-circle" />
            {/* idle pulse */}
            <circle cx={pos.x} cy={pos.y} r={BRANCH_R + 4} className="eco-branch-pulse" />
            {/* label */}
            <text
                x={pos.x} y={pos.y + 1}
                textAnchor="middle"
                dominantBaseline="central"
                className="eco-branch-text"
            >
                {branch.label.length > 10 ? branch.label.split(' ').slice(0, 2).join(' ') : branch.label}
            </text>
            {/* full label below if truncated */}
            {branch.label.length > 10 && (
                <text
                    x={pos.x} y={pos.y + 14}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="eco-branch-text eco-branch-text--sub"
                >
                    {branch.label.split(' ').slice(2).join(' ')}
                </text>
            )}
        </motion.g>
    );
}

function SubNodeEl({
    sub,
    pos,
    inView,
    reduced,
    delay,
}: {
    sub: SubNode;
    pos: { x: number; y: number };
    inView: boolean;
    reduced: boolean;
    delay: number;
}) {
    return (
        <motion.g
            initial={{ scale: reduced ? 1 : 0, opacity: reduced ? 1 : 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : reduced ? { scale: 1, opacity: 1 } : {}}
            transition={{ type: 'spring', stiffness: 100, damping: 14, delay }}
            style={{ originX: `${pos.x}px`, originY: `${pos.y}px` }}
        >
            <circle cx={pos.x} cy={pos.y} r={SUB_R} className="eco-sub-circle" />
            <text
                x={pos.x} y={pos.y + SUB_R + 14}
                textAnchor="middle"
                className="eco-sub-text"
            >
                {sub.label}
            </text>
        </motion.g>
    );
}

/* ─────────────────────────────────────────────
   Tooltip micro-card (HTML overlay)
   ───────────────────────────────────────────── */

function Tooltip({
    branch,
    pos,
}: {
    branch: BranchNode;
    pos: { x: number; y: number };
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="eco-tooltip"
            style={{
                position: 'absolute',
                left: `${(pos.x / SVG_W) * 100}%`,
                top: `${(pos.y / SVG_H) * 100}%`,
                transform: 'translate(-50%, -130%)',
                pointerEvents: 'none',
            }}
        >
            <div className="eco-tooltip__thumb">
                <img
                    src={branch.thumbnail}
                    alt={`${branch.label} preview`}
                    className="eco-tooltip__img"
                />
            </div>
            <p className="eco-tooltip__title">{branch.label}</p>
            <ul className="eco-tooltip__list">
                {branch.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                ))}
            </ul>
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   Main EcosystemMap component
   ───────────────────────────────────────────── */

export function EcosystemMap() {
    const sectionRef = useRef<HTMLElement>(null);
    const inView = useInView(sectionRef, { once: true, amount: 0.25 });
    const reduced = useReducedMotion();
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [svgBox, setSvgBox] = useState<DOMRect | null>(null);
    const svgRef = useRef<SVGSVGElement>(null);

    // Track SVG bounding box for tooltip positioning
    useEffect(() => {
        function update() {
            if (svgRef.current) {
                setSvgBox(svgRef.current.getBoundingClientRect());
            }
        }
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, []);

    const hoveredBranch = branches.find((b) => b.id === hoveredId) ?? null;
    const hoveredPos = hoveredBranch
        ? branchPositions[branches.indexOf(hoveredBranch)]
        : null;

    return (
        <section
            ref={sectionRef}
            id="ecosystem"
            className="relative overflow-hidden"
            style={{ paddingTop: 'var(--section-py)', paddingBottom: 'var(--section-py)' }}
        >
            {/* Background decorative elements */}
            {!reduced && (
                <>
                    <div className="deco-orb deco-orb--accent1" style={{ width: 300, height: 300, top: '-5%', left: '-5%', animationDelay: '-1s' }} />
                    <div className="deco-orb deco-orb--accent2" style={{ width: 220, height: 220, bottom: '0%', right: '-3%', animationDelay: '-3s' }} />
                    <div className="deco-ring" style={{ width: 90, height: 90, top: '15%', right: '5%', animationDelay: '-2s' }} />
                </>
            )}

            {/* heading */}
            <div className="container">
                <div className="eco-heading relative">
                    <MaskRevealHeading
                        className="eco-heading__title"
                        style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', letterSpacing: '-0.02em' }}
                    >
                        The Evo Ecosystem
                    </MaskRevealHeading>
                    <motion.p
                        className="eco-heading__sub"
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                    >
                        Everything you need — connected, intelligent, and always evolving.
                    </motion.p>
                </div>

                {/* map container */}
                <div className="eco-map-wrap" style={{ position: 'relative' }}>
                    <svg
                        ref={svgRef}
                        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                        className="eco-svg"
                        aria-label="Evo Ecosystem interactive diagram"
                        role="img"
                    >
                        {/* ── Lines: center → branches ── */}
                        {branches.map((branch, i) => {
                            const bp = branchPositions[i];
                            return (
                                <AnimatedLine
                                    key={`center-${branch.id}`}
                                    x1={CX} y1={CY}
                                    x2={bp.x} y2={bp.y}
                                    delay={0.2 + i * 0.15}
                                    inView={inView}
                                    reduced={reduced}
                                />
                            );
                        })}

                        {/* ── Lines: branches → sub-nodes ── */}
                        {branches.map((branch, i) => {
                            const bp = branchPositions[i];
                            const subs = getSubPositions(bp.x, bp.y, branch.subs.length);
                            return subs.map((sp, si) => (
                                <AnimatedLine
                                    key={`sub-${branch.id}-${si}`}
                                    x1={bp.x} y1={bp.y}
                                    x2={sp.x} y2={sp.y}
                                    delay={0.5 + i * 0.15 + si * 0.08}
                                    inView={inView}
                                    reduced={reduced}
                                />
                            ));
                        })}

                        {/* ── Sub-nodes ── */}
                        {branches.map((branch, i) => {
                            const bp = branchPositions[i];
                            const subs = getSubPositions(bp.x, bp.y, branch.subs.length);
                            return subs.map((sp, si) => (
                                <SubNodeEl
                                    key={`subnode-${branch.id}-${si}`}
                                    sub={branch.subs[si]}
                                    pos={sp}
                                    inView={inView}
                                    reduced={reduced}
                                    delay={0.7 + i * 0.12 + si * 0.06}
                                />
                            ));
                        })}

                        {/* ── Branch nodes ── */}
                        {branches.map((branch, i) => (
                            <BranchNodeEl
                                key={branch.id}
                                branch={branch}
                                pos={branchPositions[i]}
                                inView={inView}
                                reduced={reduced}
                                delay={0.3 + i * 0.15}
                                hoveredId={hoveredId}
                                setHoveredId={setHoveredId}
                            />
                        ))}

                        {/* ── Center node ── */}
                        <CenterNode inView={inView} reduced={reduced} />
                    </svg>

                    {/* ── Tooltip overlay (HTML, positioned absolutely) ── */}
                    <AnimatePresence>
                        {hoveredBranch && hoveredPos && svgBox && (
                            <Tooltip
                                key={hoveredBranch.id}
                                branch={hoveredBranch}
                                pos={hoveredPos}
                            />
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
