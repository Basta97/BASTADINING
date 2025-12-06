import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden bg-zinc-50 dark:bg-black">
            {/* Background Gradient/Image Placeholder */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/80 to-white dark:from-black/60 dark:via-black/80 dark:to-black z-10" />
                <div className="h-full w-full bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-30 dark:opacity-50" />
            </div>

            <div className="container relative z-20 mx-auto px-4 text-center sm:px-6 lg:px-8">
                <h1 className="mb-6 text-5xl font-bold tracking-tighter text-black dark:text-white sm:text-7xl lg:text-8xl">
                    Taste the <span className="text-amber-500">Extraordinary</span>
                </h1>
                <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-600 dark:text-zinc-300 sm:text-xl">
                    Immerse yourself in a culinary journey where tradition meets innovation.
                    Experience flavors that tell a story in every bite.
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link
                        href="/contact"
                        className="group flex items-center gap-2 rounded-full bg-amber-500 px-8 py-4 text-base font-semibold text-black transition-all hover:bg-amber-400"
                    >
                        Reserve a Table
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                        href="/menu"
                        className="rounded-full border border-zinc-200 bg-white/50 px-8 py-4 text-base font-semibold text-black backdrop-blur-sm transition-colors hover:bg-white/80 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                    >
                        View Menu
                    </Link>
                </div>
            </div>
        </section>
    );
}
