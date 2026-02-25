export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="w-full border-t border-ink/10 bg-bg">
            <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-ink/50">
                <span>&copy; {year} EVOLUSIS. All rights reserved.</span>
                <div className="flex items-center gap-6">
                    <a href="#" className="hover:text-accent-1 transition-colors">
                        Privacy
                    </a>
                    <a href="#" className="hover:text-accent-1 transition-colors">
                        Terms
                    </a>
                    <a href="#" className="hover:text-accent-1 transition-colors">
                        Contact
                    </a>
                </div>
            </div>
        </footer>
    );
}
