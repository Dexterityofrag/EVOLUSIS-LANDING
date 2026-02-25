import { useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { useReducedMotion } from '../lib/useReducedMotion';

/* ──────────────────────────────────────────────
   Data
   ────────────────────────────────────────────── */

const weekData = [
    { label: 'Mon', value: 42 },
    { label: 'Tue', value: 68 },
    { label: 'Wed', value: 55 },
    { label: 'Thu', value: 80 },
    { label: 'Fri', value: 72 },
    { label: 'Sat', value: 45 },
    { label: 'Sun', value: 60 },
];

const monthData = [
    { label: 'Jan', value: 35 },
    { label: 'Feb', value: 48 },
    { label: 'Mar', value: 62 },
    { label: 'Apr', value: 55 },
    { label: 'May', value: 78 },
    { label: 'Jun', value: 85 },
    { label: 'Jul', value: 70 },
    { label: 'Aug', value: 88 },
    { label: 'Sep', value: 76 },
    { label: 'Oct', value: 82 },
    { label: 'Nov', value: 90 },
    { label: 'Dec', value: 95 },
];

/* ──────────────────────────────────────────────
   Build smooth SVG path from data
   ────────────────────────────────────────────── */

function buildSmoothPath(
    data: { value: number }[],
    width: number,
    height: number,
    padding: number,
): string {
    const n = data.length;
    if (n === 0) return '';
    const maxVal = Math.max(...data.map(d => d.value));
    const minVal = Math.min(...data.map(d => d.value)) * 0.8;
    const range = maxVal - minVal || 1;

    const stepX = (width - padding * 2) / (n - 1);
    const points = data.map((d, i) => ({
        x: padding + i * stepX,
        y: padding + (1 - (d.value - minVal) / range) * (height - padding * 2),
    }));

    // Catmull-Rom to cubic bezier
    let path = `M ${points[0].x},${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[Math.max(0, i - 1)];
        const p1 = points[i];
        const p2 = points[i + 1];
        const p3 = points[Math.min(points.length - 1, i + 2)];

        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;

        path += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
    }
    return path;
}

/* ──────────────────────────────────────────────
   Tooltip
   ────────────────────────────────────────────── */

function ChartTooltip({ x, y, label, value }: { x: number; y: number; label: string; value: number }) {
    return (
        <motion.g
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
        >
            {/* Backdrop */}
            <rect
                x={x - 36} y={y - 42}
                width={72} height={32}
                rx={8}
                fill="var(--bg)"
                fillOpacity={0.85}
                stroke="var(--accent1)"
                strokeWidth={1}
                strokeOpacity={0.3}
                filter="url(#tooltip-shadow)"
            />
            <text
                x={x} y={y - 22}
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="Inter, sans-serif"
                fontSize={11}
                fontWeight={700}
                fill="var(--accent1)"
            >
                {label}: {value}
            </text>
        </motion.g>
    );
}

/* ──────────────────────────────────────────────
   Premium Chart Component
   ────────────────────────────────────────────── */

export function PremiumChart() {
    const reduced = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.4 });
    const [period, setPeriod] = useState<'week' | 'month'>('week');
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);

    const data = period === 'week' ? weekData : monthData;

    const W = 500;
    const H = 200;
    const PAD = 30;

    const path = buildSmoothPath(data, W, H, PAD);
    const pathLen = 1200; // generous estimate

    const n = data.length;
    const maxVal = Math.max(...data.map(d => d.value));
    const minVal = Math.min(...data.map(d => d.value)) * 0.8;
    const range = maxVal - minVal || 1;
    const stepX = (W - PAD * 2) / (n - 1);

    const handleHover = useCallback((i: number | null) => setHoverIndex(i), []);

    return (
        <div className="chart-container" ref={ref}>
            {/* Toggle */}
            <div className="chart-toggle">
                <div className="chart-toggle__track">
                    <button
                        type="button"
                        className={`chart-toggle__btn ${period === 'week' ? 'chart-toggle__btn--active' : ''}`}
                        onClick={() => setPeriod('week')}
                    >
                        Week
                    </button>
                    <button
                        type="button"
                        className={`chart-toggle__btn ${period === 'month' ? 'chart-toggle__btn--active' : ''}`}
                        onClick={() => setPeriod('month')}
                    >
                        Month
                    </button>
                    <motion.div
                        className="chart-toggle__pill"
                        animate={{ x: period === 'week' ? 0 : '100%' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                </div>
            </div>

            {/* SVG Chart */}
            <svg
                viewBox={`0 0 ${W} ${H}`}
                className="chart-svg"
                preserveAspectRatio="xMidYMid meet"
            >
                <defs>
                    {/* Gradient stroke */}
                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="var(--accent1)" />
                        <stop offset="100%" stopColor="var(--accent2)" />
                    </linearGradient>
                    {/* Area fill */}
                    <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="var(--accent1)" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="var(--accent1)" stopOpacity="0" />
                    </linearGradient>
                    {/* Tooltip shadow */}
                    <filter id="tooltip-shadow">
                        <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="rgba(0,0,0,0.15)" />
                    </filter>
                </defs>

                {/* Y-axis tick marks */}
                {[0, 0.25, 0.5, 0.75, 1].map(t => {
                    const y = PAD + (1 - t) * (H - PAD * 2);
                    return (
                        <g key={t}>
                            <line
                                x1={PAD} y1={y} x2={W - PAD} y2={y}
                                stroke="var(--ink)"
                                strokeOpacity={0.06}
                                strokeWidth={1}
                            />
                            <text
                                x={PAD - 6} y={y + 1}
                                textAnchor="end"
                                dominantBaseline="middle"
                                fontFamily="Inter, sans-serif"
                                fontSize={9}
                                fill="var(--ink)"
                                fillOpacity={0.3}
                            >
                                {Math.round(minVal + t * range)}
                            </text>
                        </g>
                    );
                })}

                {/* X-axis labels */}
                {data.map((d, i) => (
                    <text
                        key={d.label}
                        x={PAD + i * stepX}
                        y={H - 6}
                        textAnchor="middle"
                        fontFamily="Inter, sans-serif"
                        fontSize={9}
                        fontWeight={500}
                        fill="var(--ink)"
                        fillOpacity={0.4}
                    >
                        {d.label}
                    </text>
                ))}

                {/* Area fill under line */}
                {path && (
                    <motion.path
                        d={`${path} L ${PAD + (n - 1) * stepX},${H - PAD} L ${PAD},${H - PAD} Z`}
                        fill="url(#areaGrad)"
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ duration: 1, delay: 0.8 }}
                    />
                )}

                {/* Main line */}
                {path && (
                    <motion.path
                        d={path}
                        fill="none"
                        stroke="url(#lineGrad)"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray={pathLen}
                        initial={{ strokeDashoffset: reduced ? 0 : pathLen }}
                        animate={inView ? { strokeDashoffset: 0 } : {}}
                        transition={reduced ? {} : { duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                    />
                )}

                {/* Data dots (hover targets) */}
                {data.map((d, i) => {
                    const x = PAD + i * stepX;
                    const y = PAD + (1 - (d.value - minVal) / range) * (H - PAD * 2);
                    return (
                        <g key={i}>
                            {/* Invisible hover area */}
                            <rect
                                x={x - stepX / 2}
                                y={PAD}
                                width={stepX}
                                height={H - PAD * 2}
                                fill="transparent"
                                onMouseEnter={() => handleHover(i)}
                                onMouseLeave={() => handleHover(null)}
                            />
                            {/* Dot */}
                            <motion.circle
                                cx={x} cy={y} r={hoverIndex === i ? 5 : 3}
                                fill="var(--accent1)"
                                initial={{ opacity: 0 }}
                                animate={inView ? { opacity: 1 } : {}}
                                transition={{ delay: 0.8 + i * 0.05 }}
                            />
                            {/* Tooltip */}
                            {hoverIndex === i && (
                                <ChartTooltip x={x} y={y} label={d.label} value={d.value} />
                            )}
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}
