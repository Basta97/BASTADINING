import { ContactForm } from "@/components/ContactForm";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-zinc-50 py-20 dark:bg-black transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center">
                    <h1 className="mb-4 text-4xl font-bold text-black dark:text-white sm:text-5xl">Contact Us</h1>
                    <p className="text-zinc-600 dark:text-zinc-400">We&apos;d love to hear from you.</p>
                </div>
                <ContactForm />
            </div>
        </main>
    );
}
