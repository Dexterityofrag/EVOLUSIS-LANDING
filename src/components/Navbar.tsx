import { ThemeToggle } from './ThemeToggle';

const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#ecosystem', label: 'Ecosystem' },
    { href: '#dashboard-hub', label: 'Dashboard' },
    { href: '#testimonials', label: 'Testimonials' },
];

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-bg/80 border-b border-ink/10">
            <div className="container h-16 grid grid-cols-[auto_1fr_auto] items-center">
                {/* Logo — left */}
                <a href="/" className="flex items-center gap-2">
                    <span className="text-xl font-extrabold tracking-tight text-accent-1">
                        EVOLUSIS
                    </span>
                </a>

                {/* Nav Links — center */}
                <div className="hidden md:flex items-center justify-center gap-8 text-sm font-medium text-ink/70">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="nav-link"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Actions — right */}
                <div className="flex items-center gap-3 justify-self-end">
                    <ThemeToggle />
                    <a
                        href="#cta"
                        className="hidden sm:inline-flex px-4 py-2 rounded-lg text-sm font-semibold
                       bg-accent-1 text-bg hover:opacity-90 transition-opacity nav-cta-glow"
                        data-cursor-label="Get Started"
                    >
                        Get Started
                    </a>
                </div>
            </div>
        </nav>
    );
}
