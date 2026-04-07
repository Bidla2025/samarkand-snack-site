import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowUp, ShoppingCart, X, Plus, Minus, Trash2, MapPin, Phone, ChevronRight, Check } from "lucide-react";
import { toast } from "sonner";
import { MENU_CATEGORIES, WHATSAPP_PRIMARY, PHONE_PRIMARY } from "@/constants/menuData";
import type { CartItem } from "@/types/menu";
import logoImg from "@/assets/jour-nuit-logo.png";
import { Link } from "react-router-dom";

// ── WhatsApp icon ──────────────────────────────────────────────
const WA_ICON = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// ── Business open status ────────────────────────────────────────
function useBusinessStatus() {
  const now = new Date();
  const hour = now.getHours();
  // Open 12:00 (noon) to 02:00 (2 AM)
  return hour >= 12 || hour < 2;
}

// ── Cart helper ─────────────────────────────────────────────────
function makeCartId(name: string, size?: string) {
  return size ? `${name}__${size}` : name;
}

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState(MENU_CATEGORIES[0].id);
  const [showBackTop, setShowBackTop] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [address, setAddress] = useState("");
  const [orderSent, setOrderSent] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const isOpen = useBusinessStatus();

  // Scroll events
  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // IntersectionObserver for active tab
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveTab(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );
    MENU_CATEGORIES.forEach((cat) => {
      const el = document.getElementById(cat.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top, behavior: "smooth" });
    }
    const tabEl = tabsRef.current?.querySelector(`[data-tab="${id}"]`) as HTMLElement;
    tabEl?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  // Cart operations
  const addToCart = useCallback((name: string, price: number, size?: "P" | "M" | "G") => {
    const id = makeCartId(name, size);
    const label = size ? `${name} (${size})` : name;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { id, name: label, size, price, qty: 1 }];
    });
    toast.success(`تمت الإضافة ✓  Added`, {
      description: `${label} — ${price} DH`,
      duration: 2000,
    });
  }, []);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => i.id === id ? { ...i, qty: i.qty + delta } : i)
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // Build bilingual WhatsApp message
  const sendOrder = () => {
    if (cart.length === 0) return;
    const lines = cart
      .map((i) => `  • ${i.name} x${i.qty} = ${i.price * i.qty} DH`)
      .join("\n");
    const msg = encodeURIComponent(
      `السلام عليكم سناك Jour & Nuit، أريد تقديم طلب جديد:\nHello Snack Jour & Nuit, I would like to place an order:\n\n${lines}\n\nTotal/المجموع: ${totalPrice} DH\nAddress/العنوان: ${address || "..."}`
    );
    setOrderSent(true);
    setTimeout(() => {
      window.open(`https://wa.me/${WHATSAPP_PRIMARY}?text=${msg}`, "_blank");
      setTimeout(() => {
        setOrderSent(false);
        setCartOpen(false);
        setCart([]);
        setAddress("");
      }, 1500);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-brand-black">

      {/* ── Page Header ─────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#1c1005] to-brand-black pt-6 pb-8 md:pt-8 md:pb-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,_rgba(245,166,35,0.12)_0%,_transparent_65%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <Link to="/" className="inline-block mb-4">
            <img
              src={logoImg}
              alt="Snack Jour & Nuit"
              className="h-16 md:h-20 w-auto mx-auto object-contain"
              style={{ filter: "drop-shadow(0 2px 16px rgba(245,166,35,0.4))" }}
            />
          </Link>

          {/* Business status badge */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 border text-xs font-semibold ${
              isOpen
                ? "bg-green-500/10 border-green-500/30 text-green-400"
                : "bg-red-500/10 border-red-500/30 text-red-400"
            }`}>
              <span className={`w-2 h-2 rounded-full ${isOpen ? "bg-green-400 animate-pulse" : "bg-red-400"}`} />
              {isOpen ? "مفتوح الآن — Open Now" : "مغلق — Closed"}
            </div>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight mb-2">
            Menu <span className="text-gradient-gold">Snack Jour & Nuit</span>
          </h1>
          <p className="text-white/50 text-sm max-w-md mx-auto">
            Sélectionnez vos plats et commandez directement sur WhatsApp
          </p>

          {/* Quick stats */}
          <div className="flex items-center justify-center gap-5 mt-5">
            <div className="text-center">
              <div className="font-display text-lg font-bold text-brand-gold">60+</div>
              <div className="text-white/40 text-[10px] uppercase tracking-wide">Plats</div>
            </div>
            <div className="w-px h-7 bg-white/10" />
            <div className="text-center">
              <div className="font-display text-lg font-bold text-brand-gold">11</div>
              <div className="text-white/40 text-[10px] uppercase tracking-wide">Catégories</div>
            </div>
            <div className="w-px h-7 bg-white/10" />
            <div className="text-center">
              <div className="font-display text-lg font-bold text-brand-gold">100%</div>
              <div className="text-white/40 text-[10px] uppercase tracking-wide">Frais</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Sticky Category Tabs ─────────────────────────────────── */}
      <div className="sticky top-0 z-40 bg-[#111]/95 backdrop-blur-md border-b border-white/8 shadow-lg shadow-black/50">
        <div
          ref={tabsRef}
          className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide px-4 py-2.5 max-w-5xl mx-auto"
        >
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              data-tab={cat.id}
              onClick={() => scrollToSection(cat.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-semibold transition-all duration-200 whitespace-nowrap min-h-[36px] ${
                activeTab === cat.id
                  ? "bg-brand-gold text-brand-black shadow-md shadow-brand-gold/30 scale-105"
                  : "bg-white/6 text-white/55 hover:bg-white/12 hover:text-white border border-white/8"
              }`}
            >
              <span className="text-sm">{cat.icon}</span>
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* ── Menu Sections ────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-44 space-y-12 pt-6">
        {MENU_CATEGORIES.map((category) => (
          <section key={category.id} id={category.id}>

            {/* Category Header */}
            <div className="relative rounded-2xl overflow-hidden mb-5 h-28 md:h-36">
              <img src={category.image} alt={category.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-black/92 via-brand-black/65 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center px-5 md:px-7">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xl md:text-2xl">{category.icon}</span>
                    <span className="text-brand-gold/70 text-[10px] font-semibold uppercase tracking-widest">{category.subtitle}</span>
                  </div>
                  <h2 className="font-display text-xl md:text-2xl font-bold text-white leading-tight">
                    {category.title}
                  </h2>
                  <div className="text-white/40 text-xs mt-0.5 font-arabic">{category.titleAr}</div>
                </div>
              </div>
            </div>

            {/* Pizza: size-selector table */}
            {category.id === "pizza" ? (
              <div className="space-y-2">
                {/* Size legend */}
                <div className="flex items-center gap-2 mb-3">
                  {(["P", "M", "G"] as const).map((s) => (
                    <div key={s} className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-3 py-1">
                      <span className="text-brand-gold text-xs font-bold">{s}</span>
                      <span className="text-white/40 text-[10px]">
                        {s === "P" ? "Petite" : s === "M" ? "Moyenne" : "Grande"}
                      </span>
                    </div>
                  ))}
                </div>
                {category.items.map((item) => (
                  item.pizzaPrices && (
                    <div
                      key={item.name}
                      className="bg-brand-charcoal border border-white/6 rounded-2xl p-4 hover:border-brand-gold/20 transition-all duration-200"
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-white text-sm font-semibold">{item.name}</span>
                            {item.badge && (
                              <span className="bg-brand-red/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase">{item.badge}</span>
                            )}
                          </div>
                          <div className="text-white/35 text-[11px] font-arabic mt-0.5">{item.nameAr}</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(["P", "M", "G"] as const).map((size) => (
                          <button
                            key={size}
                            onClick={() => addToCart(item.name, item.pizzaPrices![size], size)}
                            className="flex flex-col items-center gap-1 bg-brand-charcoal-mid hover:bg-brand-gold/15 border border-white/8 hover:border-brand-gold/40 rounded-xl py-2.5 px-2 transition-all duration-200 group active:scale-95"
                          >
                            <span className="text-brand-gold text-xs font-bold">{size}</span>
                            <span className="text-white text-sm font-bold">{item.pizzaPrices![size]} DH</span>
                            <span className="text-[#25D366] text-[9px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                              <Plus className="w-2.5 h-2.5" /> Ajouter
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                ))}
              </div>
            ) : (
              /* Regular items grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 bg-brand-charcoal border border-white/6 rounded-2xl p-3.5 hover:border-brand-gold/20 hover:bg-[#252520] transition-all duration-200 group"
                  >
                    {/* Icon */}
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-charcoal-mid flex items-center justify-center text-lg border border-white/6 group-hover:border-brand-gold/20 transition-colors">
                      {category.icon}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-white text-sm font-semibold leading-tight">{item.name}</span>
                        {item.badge && (
                          <span className="bg-brand-red/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase">{item.badge}</span>
                        )}
                      </div>
                      {item.nameAr && (
                        <div className="text-white/35 text-[11px] font-arabic">{item.nameAr}</div>
                      )}
                      <div className="mt-1 text-brand-gold text-xs font-bold">{item.price} DH</div>
                    </div>

                    {/* Add button */}
                    <button
                      onClick={() => addToCart(item.name, item.price!)}
                      className="flex-shrink-0 w-9 h-9 rounded-xl bg-brand-gold/10 hover:bg-brand-gold border border-brand-gold/30 hover:border-brand-gold text-brand-gold hover:text-brand-black flex items-center justify-center transition-all duration-200 active:scale-90 min-w-[36px] min-h-[36px]"
                      aria-label={`Ajouter ${item.name}`}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}

        {/* Bottom promo */}
        <div className="rounded-2xl bg-gradient-to-r from-brand-gold/10 via-brand-charcoal to-brand-red/10 border border-brand-gold/15 p-6 text-center">
          <div className="text-3xl mb-3">🍽️</div>
          <h3 className="font-display text-xl font-bold text-white mb-1">Vous avez une question?</h3>
          <p className="text-white/50 text-sm mb-4 max-w-xs mx-auto">Contactez-nous directement sur WhatsApp</p>
          <a
            href={`https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent("السلام عليكم سناك Jour & Nuit، عندي سؤال:\nHello Snack Jour & Nuit, I have a question:")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105 text-sm"
          >
            <WA_ICON />
            Nous contacter
          </a>
        </div>
      </div>

      {/* ── Floating Buttons ─────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
        <div className="max-w-5xl mx-auto px-4 pb-5 flex items-end justify-between gap-3">

          {/* Left: phone + back-to-top */}
          <div className="flex flex-col items-start gap-2">
            {/* Floating phone */}
            <a
              href={`tel:${PHONE_PRIMARY}`}
              className="pointer-events-auto w-12 h-12 rounded-full bg-brand-red flex items-center justify-center shadow-xl shadow-brand-red/40 hover:bg-brand-red-light transition-all duration-200 hover:scale-110 active:scale-95"
              aria-label="Appeler"
            >
              <Phone className="w-5 h-5 text-white" />
            </a>
            {/* Back to top */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={`pointer-events-auto w-10 h-10 rounded-full bg-brand-charcoal-light border border-white/10 flex items-center justify-center text-white/60 hover:text-brand-gold hover:border-brand-gold/30 shadow-xl shadow-black/50 transition-all duration-300 ${
                showBackTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
              }`}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

          {/* Right: cart button */}
          <button
            onClick={() => setCartOpen(true)}
            className="pointer-events-auto relative flex items-center gap-3 bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold px-5 py-3.5 rounded-full shadow-2xl shadow-brand-gold/40 transition-all duration-200 hover:scale-105 active:scale-95 text-sm"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Panier</span>
            {totalItems > 0 && (
              <>
                <span className="bg-brand-red text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[22px] text-center">
                  {totalItems}
                </span>
                <span className="text-brand-black/70 text-xs font-semibold">{totalPrice} DH</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Cart Drawer ───────────────────────────────────────────── */}
      {cartOpen && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />

          {/* Panel */}
          <div className="relative w-full sm:max-w-md bg-[#1a1a14] border border-brand-gold/20 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-white/8 flex-shrink-0">
              <div>
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-brand-gold" />
                  Panier / السلة
                </h2>
                <p className="text-white/40 text-xs mt-0.5">{totalItems} article(s) · {totalPrice} DH</p>
              </div>
              <button onClick={() => setCartOpen(false)} className="w-9 h-9 rounded-xl bg-white/6 hover:bg-white/12 flex items-center justify-center text-white/60 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items list */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-4xl mb-3">🛒</div>
                  <p className="text-white/40 text-sm">Votre panier est vide</p>
                  <p className="text-white/25 text-xs mt-1">السلة فارغة</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 bg-brand-charcoal rounded-2xl p-3 border border-white/5">
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium leading-tight truncate">{item.name}</p>
                      <p className="text-brand-gold text-xs font-bold mt-0.5">{item.price} DH / unité</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 rounded-lg bg-white/8 hover:bg-white/15 flex items-center justify-center text-white/70 transition-colors">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-white text-sm font-bold w-5 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 rounded-lg bg-white/8 hover:bg-white/15 flex items-center justify-center text-white/70 transition-colors">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-white text-sm font-bold w-14 text-right">{item.price * item.qty} DH</div>
                    <button onClick={() => removeItem(item.id)} className="w-7 h-7 rounded-lg bg-red-500/10 hover:bg-red-500/25 flex items-center justify-center text-red-400 transition-colors">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-5 pb-6 pt-3 border-t border-white/8 flex-shrink-0 space-y-3">
                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">Total / المجموع</span>
                  <span className="text-brand-gold text-xl font-bold">{totalPrice} DH</span>
                </div>

                {/* Address input */}
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Votre adresse / عنوانك (facultatif)"
                    className="w-full bg-brand-charcoal border border-white/10 focus:border-brand-gold/40 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition-colors"
                  />
                </div>

                {/* Order button */}
                <button
                  onClick={sendOrder}
                  disabled={orderSent}
                  className={`w-full flex items-center justify-center gap-2.5 font-bold py-4 rounded-2xl transition-all duration-300 text-sm ${
                    orderSent
                      ? "bg-green-500 text-white scale-95"
                      : "bg-[#25D366] hover:bg-[#20BD5A] text-white hover:scale-[1.02] active:scale-[0.98]"
                  }`}
                >
                  {orderSent ? (
                    <>
                      <Check className="w-5 h-5" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <WA_ICON className="w-5 h-5" />
                      Commander sur WhatsApp
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p className="text-white/25 text-[10px] text-center">
                  Votre commande sera envoyée en arabe et anglais
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
