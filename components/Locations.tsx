import { MapPin } from "lucide-react";
import Image from "next/image";

const locations = [
    {
        id: 1,
        city: "Cairo",
        address: "Nile City Towers, Corniche El Nil, 11221",
        phone: "+20 2 2461 9999",
        image: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 2,
        city: "Alexandria",
        address: "San Stefano Grand Plaza, El-Gaish Rd",
        phone: "+20 3 581 8000",
        image: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 3,
        city: "Giza",
        address: "Marriott Mena House, 6 Pyramids Road",
        phone: "+20 2 3377 3222",
        image: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?q=80&w=2070&auto=format&fit=crop",
    },
];

export function Locations() {
    return (
        <section className="bg-white py-20 dark:bg-zinc-950 transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center">
                    <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl">Our Locations</h2>
                    <p className="text-zinc-600 dark:text-zinc-400">Find us in major cities across the country.</p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {locations.map((location) => (
                        <div key={location.id} className="group overflow-hidden rounded-2xl bg-zinc-50 border border-zinc-200 dark:bg-zinc-900 dark:border-white/5 transition-colors duration-300">
                            <div className="aspect-video w-full overflow-hidden">
                                <Image
                                    src={location.image}
                                    alt={location.city}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    width={200}
                                    height={200}
                                    layout="responsive"
                                    />
                            </div>
                            <div className="p-6">
                                <h3 className="mb-2 text-xl font-bold text-black dark:text-white">{location.city}</h3>
                                <div className="space-y-2 text-zinc-600 dark:text-zinc-400">
                                    <div className="flex items-start gap-2">
                                        <MapPin className="mt-1 h-4 w-4 shrink-0 text-amber-500" />
                                        <span>{location.address}</span>
                                    </div>
                                    <p className="pl-6">{location.phone}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
