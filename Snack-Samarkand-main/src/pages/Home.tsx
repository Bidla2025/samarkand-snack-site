import Hero from "@/components/features/Hero";
import MenuSection from "@/components/features/MenuSection";
import AtmosphereSection from "@/components/features/AtmosphereSection";
import ContactFooter from "@/components/features/ContactFooter";

export default function Home() {
  return (
    <main>
      <Hero />
      <MenuSection />
      <AtmosphereSection />
      <ContactFooter />
    </main>
  );
}
