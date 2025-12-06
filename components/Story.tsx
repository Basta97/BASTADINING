import Image from "next/image";

export function Story() {
    return (
        <section className="py-20 bg-zinc-50 dark:bg-black transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    <div className="relative h-[400px] w-full overflow-hidden rounded-2xl lg:h-[600px]">
                        <Image 
                            src="https://images.unsplash.com/photo-1572252009286-268acec5ca0a?q=80&w=2070&auto=format&fit=crop"
                            alt="Chef cooking"
                            className="h-full w-full object-cover"
                            
                            layout="fill"
                        />
                    </div>
                    <div className="flex flex-col gap-6">
                        <h2 className="text-3xl font-bold text-black dark:text-white sm:text-4xl">
                            Our <span className="text-amber-500">Heritage</span>
                        </h2>
                        <p className="text-lg text-zinc-600 dark:text-zinc-300">
                            Founded in the heart of Cairo, LuxeDining brings the timeless flavors of Egypt to the modern table. We honor the rich culinary history of the Nile Valley, blending ancient recipes with contemporary elegance.
                        </p>
                        <p className="text-zinc-600 dark:text-zinc-400">
                            Our executive chef, Ahmed Hassan, draws inspiration from his grandmother's kitchen in Luxor and his training in the finest restaurants of Europe. He believes that true Egyptian cuisine is a celebration of spices, fresh ingredients, and generous hospitality.
                        </p>
                        <p className="text-zinc-600 dark:text-zinc-400">
                            From the bustling streets of Khan el-Khalili to the serene banks of the Nile, every dish tells a story of our vibrant culture. We invite you to experience the warmth and richness of Egypt with us.
                        </p>
                        <div className="mt-4 grid grid-cols-3 gap-4 border-t border-zinc-200 pt-8 dark:border-white/10">
                            <div>
                                <span className="block text-3xl font-bold text-amber-500">15+</span>
                                <span className="text-sm text-zinc-600 dark:text-zinc-400">Years of Excellence</span>
                            </div>
                            <div>
                                <span className="block text-3xl font-bold text-amber-500">50+</span>
                                <span className="text-sm text-zinc-600 dark:text-zinc-400">Awards Won</span>
                            </div>
                            <div>
                                <span className="block text-3xl font-bold text-amber-500">10k+</span>
                                <span className="text-sm text-zinc-600 dark:text-zinc-400">Happy Guests</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
