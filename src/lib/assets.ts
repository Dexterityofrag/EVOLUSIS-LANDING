/**
 * Configurable hero tab assets.
 *
 * All paths are relative to the `public/` directory so Vite
 * serves them as static files at build time.  To swap a preview,
 * just change the path string here — no imports needed.
 */

export interface HeroTab {
    id: string;
    label: string;
    oneLiner: string;
    previewLight: string;
    previewDark: string;
    chips: string[];
}

export const heroTabs: HeroTab[] = [
    {
        id: 'evo-chat',
        label: 'Evo Chat',
        oneLiner: 'Instant answers, powered by context-aware AI.',
        previewLight: '/EvoChat/Desktop/Light/Home.png',
        previewDark: '/EvoChat/Desktop/Dark/Home_Dark.png',
        chips: ['Summarize my notes', 'Draft a reply', 'Explain this code'],
    },
    {
        id: 'evo-voice',
        label: 'Evo Voice Coach',
        oneLiner: 'Real-time coaching for confident communication.',
        previewLight: '/EvoCoach/Desktop/Light/Evo Coach Mobile Screen Design.png',
        previewDark: '/EvoCoach/Desktop/Dark/Evo Coach Mobile Screen Design.png',
        chips: ['Pace analysis', 'Filler-word alert', 'Tone feedback'],
    },
];
