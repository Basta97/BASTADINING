import { AuthForm } from "@/components/AuthForm";

export default function AuthPage() {
    return (
        <main className="flex min-h-[calc(100vh-64px)] w-full items-center justify-center bg-zinc-50 px-4 py-12 dark:bg-black transition-colors duration-300">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center opacity-10 dark:opacity-20" />
            <div className="relative z-10 w-full max-w-md">
                <AuthForm />
            </div>
        </main>
    );
}
