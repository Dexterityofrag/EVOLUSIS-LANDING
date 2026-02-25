import { type ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { AmbientBackground } from './AmbientBackground';

interface LayoutProps {
    children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen bg-bg text-ink transition-colors duration-300 relative">
            <AmbientBackground />
            <Navbar />
            <main className="relative z-[1]">{children}</main>
            <Footer />
        </div>
    );
}
