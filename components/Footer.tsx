import Link from "next/link";

export function Footer() {
    return (
        <footer className="w-full border-t border-zinc-200 bg-zinc-50 py-12 dark:border-white/10 dark:bg-black transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="flex flex-col gap-4">
                        <span className="text-xl font-bold tracking-tighter text-black dark:text-white">
                            BASTA<span className="text-amber-500">DINING</span>
                        </span>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            Experience the finest Egyptian culinary delights in a modern and elegant atmosphere.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold text-black dark:text-white">Quick Links</h3>
                        <ul className="flex flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                            <li><Link href="/" className="hover:text-amber-500">Home</Link></li>
                            <li><Link href="/about" className="hover:text-amber-500">About Us</Link></li>
                            <li><Link href="/menu" className="hover:text-amber-500">Menu</Link></li>
                            <li><Link href="/contact" className="hover:text-amber-500">Reservations</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold text-black dark:text-white">Contact</h3>
                        <ul className="flex flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                            <li>Nile City Towers, Cairo</li>
                            <li>+20 2 2461 9999</li>
                            <li>info@luxedining.eg</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold text-black dark:text-white">Hours</h3>
                        <ul className="flex flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                            <li>Mon-Sun: 12pm - 1am</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-zinc-200 pt-8 text-center text-sm text-zinc-500 dark:border-white/10">
                    © {new Date().getFullYear()} LuxeDining. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
