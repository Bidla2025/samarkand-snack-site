import { useState } from "react";
import MenuCategoryCard from "./MenuCategoryCard";
import { MENU_CATEGORIES, WHATSAPP_PRIMARY } from "@/constants/menuData";

const FILTER_TABS = [
  { id: "all", label: "Tout le Menu" },
  { id: "pasticcio", label: "Pasticcio" },
  { id: "pizza", label: "Pizza" },
  { id: "tacos", label: "Tacos" },
  { id: "sandwiches", label: "Sandwiches" },
  { id: "plats-poulet", label: "Plats" },
  { id: "salades-jus", label: "Salades & Jus" },
];

export default function MenuSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((c) => c.id === activeFilter);

  const whatsappAllMenu = `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(
    "\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064a\u0643\u0645 \u0633\u0646\u0627\u0643 Jour & Nuit\u060c \u0623\u0631\u064a\u062f \u0645\u0639\u0631\u0641\u0629 \u0627\u0644\u0645\u0632\u064a\u062f \u0639\u0646 \u0627\u0644\u0645\u0646\u064a.\nHello! I want to know more about your menu. Thanks!"
  )}`;

  return (
    <section id="menu" className="py-20 md:py-28 bg-brand-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(139,0,0,0.08)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(245,166,35,0.05)_0%,_transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="section-subtitle">Notre Carte</div>
          <h2 className="section-title text-3xl md:text-5xl">
            Menu <span className="text-gradient-gold">Complet</span>
          </h2>
          <div className="divider-gold mx-auto mt-4 mb-6" />
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Découvrez nos spécialités préparées avec des ingrédients frais chaque jour. 
            Cliquez sur "Commander" pour envoyer votre commande directement sur WhatsApp.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-3 mb-10 -mx-4 px-4">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                activeFilter === tab.id
                  ? "bg-brand-red text-white shadow-lg shadow-brand-red/30"
                  : "bg-brand-charcoal-mid text-white/60 hover:text-white hover:bg-brand-charcoal-light border border-white/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filtered.map((category, index) => (
            <MenuCategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <div className="inline-flex flex-col items-center gap-4">
            <p className="text-white/50 text-sm">
              Vous ne trouvez pas ce que vous cherchez ? Contactez-nous directement!
            </p>
            <a
              href={whatsappAllMenu}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base px-8 py-4"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Commander via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
