import { Story } from "@/components/Story";
import { Locations } from "@/components/Locations";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-zinc-50 dark:bg-black transition-colors duration-300">
            <div className="bg-white py-20 text-center dark:bg-zinc-900 transition-colors duration-300">
                <h1 className="text-4xl font-bold text-black dark:text-white sm:text-5xl">About Us</h1>
                <p className="mt-4 text-zinc-600 dark:text-zinc-400">Discover the passion behind the plate.</p>
            </div>
            <Story />
            <Locations />
        </main>
    );
}
