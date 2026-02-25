/**
 * Dashboard Hub — crop configuration for collage panels.
 *
 * Each entry defines a cropped "window" into the full dashboard screenshot.
 * Uses CSS background-image + background-position + background-size
 * to precisely carve out the specific region for each panel.
 */

export interface DashboardCrop {
    id: string;
    label: string;
    /** Path to light-mode image (relative to public/) */
    srcLight: string;
    /** Path to dark-mode image (relative to public/) */
    srcDark: string;
    /** CSS background-position value, e.g. '10% 15%' */
    bgPosition: string;
    /** CSS background-size value, e.g. '280% auto' — higher = more zoomed in */
    bgSize: string;
    /** CSS aspect-ratio for the panel, e.g. '3 / 2' */
    aspectRatio: string;
    /** Grid area name for bento layout */
    gridArea: string;
}

export const dashboardCrops: DashboardCrop[] = [
    {
        id: 'today-focus',
        label: "Today's Focus",
        srcLight: '/Dashbard/Desktop/Desktop_Light.png',
        srcDark: '/Dashbard/Desktop/Desktop_Dark.png',
        bgPosition: '15% 8%',
        bgSize: '280% auto',
        aspectRatio: '3 / 2',
        gridArea: 'focus',
    },
    {
        id: 'streak',
        label: 'Streak & Sessions',
        srcLight: '/Dashbard/Desktop/Desktop_Light.png',
        srcDark: '/Dashbard/Desktop/Desktop_Dark.png',
        bgPosition: '95% 2%',
        bgSize: '400% auto',
        aspectRatio: '1 / 1',
        gridArea: 'streak',
    },
    {
        id: 'evo-coach',
        label: 'Evo Coach',
        srcLight: '/Dashbard/Desktop/Desktop_Light.png',
        srcDark: '/Dashbard/Desktop/Desktop_Dark.png',
        bgPosition: '5% 50%',
        bgSize: '340% auto',
        aspectRatio: '4 / 3',
        gridArea: 'coach',
    },
    {
        id: 'evo-chat',
        label: 'Evo Chat',
        srcLight: '/Dashbard/Desktop/Desktop_Light.png',
        srcDark: '/Dashbard/Desktop/Desktop_Dark.png',
        bgPosition: '38% 50%',
        bgSize: '340% auto',
        aspectRatio: '4 / 3',
        gridArea: 'chat',
    },
    {
        id: 'idp-coach',
        label: 'IDP Coach',
        srcLight: '/Dashbard/Desktop/Desktop_Light.png',
        srcDark: '/Dashbard/Desktop/Desktop_Dark.png',
        bgPosition: '82% 46%',
        bgSize: '380% auto',
        aspectRatio: '1 / 1',
        gridArea: 'achieve',
    },
    {
        id: 'benchmark',
        label: 'Company Benchmark',
        srcLight: '/Dashbard/Desktop/Desktop_Light.png',
        srcDark: '/Dashbard/Desktop/Desktop_Dark.png',
        bgPosition: '8% 96%',
        bgSize: '280% auto',
        aspectRatio: '3 / 2',
        gridArea: 'bench',
    },
    {
        id: 'activity',
        label: 'Weekly Activity',
        srcLight: '/Dashbard/Desktop/Desktop_Light.png',
        srcDark: '/Dashbard/Desktop/Desktop_Dark.png',
        bgPosition: '70% 96%',
        bgSize: '280% auto',
        aspectRatio: '3 / 2',
        gridArea: 'activity',
    },
];
