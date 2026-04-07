import { useState } from "react";
import { ChevronDown, ChevronUp, ShoppingBag } from "lucide-react";
import type { MenuCategory } from "@/types/menu";
import { buildWhatsAppLink } from "@/constants/menuData";

interface Props {
  category: MenuCategory;
  index: number;
}

export default function MenuCategoryCard({ category, index }: Props) {
  const [expanded, setExpanded] = useState(false);

  const visibleItems = expanded ? category.items : category.items.slice(0, 3);

  return (
    <div
      className="card-food group"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Image */}
      <div className="relative h-48 md:h-52 overflow-hidden">
        <img
          src={category.image}
          alt={category.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${category.color} via-transparent to-transparent opacity-80`} />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal-light via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <div className="bg-brand-black/80 backdrop-blur-sm border border-brand-gold/30 rounded-full px-3 py-1 flex items-center gap-2">
            <span className="text-base">{category.icon}</span>
            <span className="text-brand-gold text-xs font-semibold tracking-wide">{category.subtitle}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-xl font-bold text-white mb-4">{category.title}</h3>

        {/* Items */}
        <div className="space-y-3">
          {visibleItems.map((item) => (
            <div
              key={item.name}
              className="flex items-start justify-between gap-3 group/item p-2 rounded-xl hover:bg-white/5 transition-colors duration-200"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-white text-sm font-medium leading-tight">{item.name}</span>
                  {item.badge && (
                    <span className="inline-block bg-brand-red/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap">
                      {item.badge}
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="text-white/50 text-xs mt-1 leading-snug line-clamp-2">{item.description}</p>
                )}
              </div>
              <a
                href={buildWhatsAppLink(item.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 flex items-center gap-1.5 bg-[#25D366]/10 hover:bg-[#25D366] border border-[#25D366]/30 hover:border-[#25D366] text-[#25D366] hover:text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap"
                aria-label={`Commander ${item.name} via WhatsApp`}
              >
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Commander
              </a>
            </div>
          ))}
        </div>

        {/* Show more / less */}
        {category.items.length > 3 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-4 w-full flex items-center justify-center gap-2 text-brand-gold/70 hover:text-brand-gold text-xs font-medium py-2 border-t border-white/5 hover:border-brand-gold/20 transition-colors duration-200"
          >
            {expanded ? (
              <>Voir moins <ChevronUp className="w-4 h-4" /></>
            ) : (
              <>+{category.items.length - 3} autres plats <ChevronDown className="w-4 h-4" /></>
            )}
          </button>
        )}

        {/* Category order button */}
        <a
          href={buildWhatsAppLink(`un plat de la catégorie ${category.title}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 w-full flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-light text-white font-semibold text-sm py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-brand-red/30 active:scale-95"
        >
          <ShoppingBag className="w-4 h-4" />
          Commander cette catégorie
        </a>
      </div>
    </div>
  );
}
