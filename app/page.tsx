import { Hero } from "@/components/Hero";
import { Menu } from "@/components/Menu";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <Menu />
    </main>
  );
}
