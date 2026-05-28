"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

/* ============================================================ DATA */

const PROFILE_PHOTO = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&q=80&auto=format&fit=crop";

const HERO_SLIDES = [
  { img: "/hero1.png", alt: "ԲԱՐԻ ԳԱԼՈՒՍՏ — Welcome to Bidygo" },
  { img: "/hero2.png", alt: "ԿԱՐԵՎՈՐ Է ԻՄԱՆԱԼ — Important to know" },
];

const TESTIMONIALS = [
  { name: "Հայկ Մ.", role: "Yerevan", avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=160&q=80&auto=format&fit=crop", brand: "PUMA", product: "Suede Classic XXI", listed: 42000, approved: 30000, ago: "2d" },
  { name: "Անի Կ.", role: "Yerevan", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&q=80&auto=format&fit=crop", brand: "Tamaris", product: "Mocca leather tote", listed: 24000, approved: 19800, ago: "5d" },
  { name: "Դավիթ Գ.", role: "Gyumri", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&q=80&auto=format&fit=crop", brand: "Kokchian", product: "Pearl & silver chain", listed: 67000, approved: 58500, ago: "1w" },
  { name: "Մարիամ Ս.", role: "Vanadzor", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=160&q=80&auto=format&fit=crop", brand: "By Kaori", product: "Odi et amo 50ml", listed: 36400, approved: 31000, ago: "2w" },
];

const FOR_YOU = [
  { brand: "Sport Direct", partner: "SD", name: "SALINA 250MS Men's Slides", price: 4750, was: 9500, img: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500&q=80&auto=format&fit=crop", pending: false },
  { brand: "Tamaris", partner: "TM", name: "Mocca leather tote — Cognac", price: 24000, was: null, img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500&q=80&auto=format&fit=crop", pending: true, yourOffer: 19800 },
  { brand: "Casio", partner: "CS", name: "G-Shock GA-2100 Black", price: 38900, was: null, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80&auto=format&fit=crop", pending: false },
  { brand: "Conte", partner: "CN", name: "Conte Elegant 40 DEN Tights", price: 2800, was: null, img: "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=500&q=80&auto=format&fit=crop", pending: false },
];

const TRENDING = [
  { brand: "Kokchian", partner: "KK", name: "Pearl chain necklace", price: 67000, img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80&auto=format&fit=crop", rank: 1 },
  { brand: "By Kaori", partner: "BK", name: "Odi et amo · 50ml", price: 36400, img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&q=80&auto=format&fit=crop", rank: 2 },
  { brand: "Zara", partner: "ZA", name: "Linen oversized blazer", price: 18900, img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&q=80&auto=format&fit=crop", rank: 3 },
];

const PARTNERS = [
  { name: "Tamaris", domain: "tamaris.com" },
  { name: "PUMA", domain: "puma.com" },
  { name: "Conte", domain: "conte.ua" },
  { name: "UNIQLO", domain: "uniqlo.com" },
  { name: "LC Waikiki", domain: "lcwaikiki.com" },
  { name: "Defacto", domain: "defacto.com.tr" },
  { name: "Bershka", domain: "bershka.com" },
  { name: "Zara", domain: "zara.com" },
  { name: "Mango", domain: "mango.com" },
  { name: "Adidas", domain: "adidas.com" },
];

const MARKETPLACES = [
  { name: "Amazon", domain: "amazon.com" },
  { name: "Wildberries", domain: "wildberries.ru" },
  { name: "eBay", domain: "ebay.com" },
  { name: "ZARA", domain: "zara.com" },
  { name: "FARFETCH", domain: "farfetch.com" },
  { name: "LEGO", domain: "lego.com" },
  { name: "Lonsdale", domain: "lonsdale.com" },
  { name: "B&Q", domain: "diy.com" },
  { name: "Matalan", domain: "matalan.co.uk" },
];

const CATEGORIES = [
  { name: "Clothing", count: 2140, img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80&auto=format&fit=crop" },
  { name: "Shoes", count: 948, img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80&auto=format&fit=crop" },
  { name: "Bags", count: 412, img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&q=80&auto=format&fit=crop" },
  { name: "Jewelry", count: 288, img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80&auto=format&fit=crop" },
];

/* ============================================================ HELPERS */

const fmt = (n: number) => n.toLocaleString("en-US");
const logo = (domain: string) => `https://icon.horse/icon/${domain}`;

function useCountUp(target: number, duration = 900) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
}

/* ============================================================ ICONS */

const Ic = ({ d, w = 22, sw = 2 }: { d: string; w?: number; sw?: number }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const CategoriesGrid = ({ w = 20 }: { w?: number }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="8" height="8" rx="2.5" stroke="currentColor" strokeWidth="2" />
    <rect x="13" y="3" width="8" height="8" rx="2.5" stroke="currentColor" strokeWidth="2" />
    <rect x="3" y="13" width="8" height="8" rx="2.5" stroke="currentColor" strokeWidth="2" />
    <rect x="13" y="13" width="8" height="8" rx="2.5" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const ShopBag = ({ w = 22 }: { w?: number }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5.5 8h13l-.8 11a2.5 2.5 0 0 1-2.5 2.3H8.8A2.5 2.5 0 0 1 6.3 19L5.5 8z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);

const Handshake = ({ w = 22 }: { w?: number }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 17 8.5 19.5a1.7 1.7 0 0 1-2.4-2.4l1-1" />
    <path d="m14 14 3 3a1.7 1.7 0 0 0 2.4-2.4L17 12" />
    <path d="M5 13 3 11l5-5h4l3 3-4 4 3 3-1 1" />
    <path d="M16 7h4l1 1v3l-2 2" />
  </svg>
);

/* Price tag — used for the Offers tab (universal "deal" icon) */
const PriceTag = ({ w = 22 }: { w?: number }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <circle cx="7" cy="7" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);

const Refresh = ({ w = 16 }: { w?: number }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a9 9 0 1 1-3-6.7" />
    <path d="M21 4v6h-6" />
  </svg>
);

const Heart = () => (
  <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M12 21s-7-4.5-9-9C1 7 5 4 8 5.5 10 6.4 12 9 12 9s2-2.6 4-3.5C19 4 23 7 21 12c-2 4.5-9 9-9 9z" />
  </svg>
);

/* Only override with URLs I'm confident exist. Everything else falls through to favicon services. */
const LOGO_OVERRIDES: Record<string, string> = {
  "amazon.com": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  "ebay.com": "https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg",
  "lego.com": "https://upload.wikimedia.org/wikipedia/commons/2/24/LEGO_logo.svg",
  "zara.com": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg",
};

/* Hand-crafted logo tiles for brands where no reliable public CDN gives a clean version. */
const CUSTOM_LOGOS: Record<string, () => React.ReactElement> = {
  "wildberries.ru": () => (
    <div className="w-full h-full grid place-items-center">
      <div className="px-2.5 py-1 rounded-md" style={{ background: "linear-gradient(135deg, #A726FF 0%, #FF26D4 100%)" }}>
        <span className="text-white font-black italic leading-none" style={{ fontFamily: "var(--font-display)", fontSize: 16, letterSpacing: "-0.06em" }}>wb</span>
      </div>
    </div>
  ),
  "diy.com": () => (
    <div className="w-full h-full grid place-items-center">
      <div className="px-1.5 py-1 rounded-sm" style={{ background: "#FF6600" }}>
        <span className="text-white font-black leading-none" style={{ fontFamily: "var(--font-display)", fontSize: 14 }}>B&amp;Q</span>
      </div>
    </div>
  ),
  "conte.ua": () => (
    <div className="w-full h-full grid place-items-center">
      <div className="text-center" style={{ color: "#C30D2F" }}>
        <div className="font-bold italic leading-none" style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 15, letterSpacing: "-0.01em" }}>Conte</div>
        <div className="uppercase font-semibold mt-0.5" style={{ fontSize: 6, letterSpacing: "0.18em" }}>Elegant</div>
      </div>
    </div>
  ),
  "lcwaikiki.com": () => (
    <div className="w-full h-full grid place-items-center">
      <div className="text-center leading-none">
        <span className="font-black" style={{ fontFamily: "var(--font-display)", color: "#032775", fontSize: 18, letterSpacing: "-0.06em" }}>LCW</span>
        <div className="font-semibold mt-0.5" style={{ color: "#032775", fontSize: 6, letterSpacing: "0.16em" }}>WAIKIKI</div>
      </div>
    </div>
  ),
};

/* Brand logo with fallback chain:
   1. Hardcoded override (Wikipedia SVG for known-good brands)
   2. Google FaviconV2 (gstatic) — high-res for most major brands
   3. icon.horse — aggregator
   4. Google s2 favicons — low-res but reliable last-resort image
   5. Text initials — when everything fails */
function Logo({ domain, alt }: { domain: string; alt: string }) {
  const [stage, setStage] = useState(0);
  const custom = CUSTOM_LOGOS[domain];
  if (custom) return custom();
  const override = LOGO_OVERRIDES[domain];
  const urls = [
    ...(override ? [override] : []),
    `https://t1.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=256`,
    `https://icon.horse/icon/${domain}`,
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
  ];
  if (stage >= urls.length) {
    const initials = alt.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
    return (
      <div className="w-full h-full grid place-items-center font-display font-extrabold text-[13px] text-navy">{initials}</div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={urls[stage]}
      alt={alt}
      className="w-full h-full object-contain"
      onError={() => setStage((s) => s + 1)}
      referrerPolicy="no-referrer"
    />
  );
}

/* ============================================================ TOP CHROME */

function StatusBar() {
  return (
    <div className="relative z-10 flex items-center justify-between px-7 pt-3 font-display font-semibold text-[14px] text-navy">
      <span className="tnum">9:41</span>
      <span className="flex items-center gap-1.5">
        <span className="flex items-end gap-0.5">
          <i className="block w-[3px] h-[4px] bg-navy rounded-[1px]" />
          <i className="block w-[3px] h-[6px] bg-navy rounded-[1px]" />
          <i className="block w-[3px] h-[8px] bg-navy rounded-[1px]" />
          <i className="block w-[3px] h-[10px] bg-navy rounded-[1px]" />
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M2 9c4-4 16-4 20 0M5.5 12.5c2.5-2.5 11-2.5 13 0M9 16c1-1 5-1 6 0M12 19v.5" /></svg>
        <span className="relative inline-flex items-center w-[24px] h-[11px] rounded-[3px] border-[1.5px] border-navy p-[1.5px]">
          <i className="block w-[70%] h-full bg-navy rounded-[1px]" />
          <i className="absolute -right-[3px] top-[3px] w-[2px] h-[5px] bg-navy rounded-r-[1px]" />
        </span>
      </span>
    </div>
  );
}

function TopBar() {
  return (
    <div className="flex items-center gap-2 px-4 pt-2.5 pb-3">
      <button aria-label="Categories" className="grid place-items-center w-11 h-11 rounded-2xl bg-white text-navy shadow-[var(--shadow-card)] active:scale-95 spring transition-transform">
        <CategoriesGrid w={20} />
      </button>
      <div className="flex-1 h-11 rounded-2xl bg-white shadow-[var(--shadow-card)] flex items-center px-3.5 gap-2 text-navy-mute text-[13px] overflow-hidden">
        <Ic d="M11 11m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M20 20l-3.5-3.5" w={15} />
        <span className="truncate">Search…</span>
      </div>
      <button aria-label="Cart" className="relative grid place-items-center w-11 h-11 rounded-2xl bg-white text-navy shadow-[var(--shadow-card)] active:scale-95 spring transition-transform">
        <ShopBag w={20} />
        <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] grid place-items-center rounded-full bg-orange text-white text-[9px] font-extrabold tnum px-1" style={{ boxShadow: "0 2px 6px rgb(255 106 31 / 0.5)" }}>2</span>
      </button>
      <button aria-label="Profile" className="relative w-11 h-11 rounded-full overflow-hidden shadow-[var(--shadow-card)] active:scale-95 spring transition-transform ring-2 ring-white">
        <Image src={PROFILE_PHOTO} alt="Արամ" fill sizes="44px" className="object-cover" />
      </button>
    </div>
  );
}

/* ============================================================ HERO + SAVINGS */

function HeroCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="px-4">
      <div className="relative aspect-[2.4/1] rounded-[24px] overflow-hidden shadow-[var(--shadow-card-hi)]" style={{ background: "var(--color-peach)" }}>
        <AnimatePresence mode="wait">
          {HERO_SLIDES.map((s, idx) =>
            idx === i ? (
              <motion.div key={idx} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }} className="absolute inset-0">
                <Image src={s.img} alt={s.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 430px" priority={idx === 0} />
              </motion.div>
            ) : null
          )}
        </AnimatePresence>
        <div className="absolute bottom-2.5 left-0 right-0 flex justify-center gap-1.5 z-10">
          {HERO_SLIDES.map((_, idx) => (
            <button key={idx} onClick={() => setI(idx)} aria-label={`Slide ${idx + 1}`} className={`h-1.5 rounded-full transition-all spring ${idx === i ? "w-5 bg-orange" : "w-1.5 bg-navy/20"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SavingsTicker() {
  const val = useCountUp(14840, 1100);
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }} className="mx-4 mt-3 relative overflow-hidden rounded-[24px] shadow-[var(--shadow-card-hi)] p-5" style={{ background: "linear-gradient(150deg, #FFF8F0 0%, #FFE9D9 100%)" }}>
      <div className="absolute -right-8 -top-6 w-44 h-44 rounded-full opacity-60 blur-[2px]" style={{ background: "radial-gradient(circle, #FFFFFF 0%, transparent 60%)" }} />
      <div className="relative">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-orange-deep">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-deep animate-pulse" /> Saved this month
        </div>
        <div className="mt-1 flex items-baseline gap-1.5 font-display font-black text-navy text-[44px] leading-none tracking-[-0.045em] tnum">
          {fmt(val)} <span className="text-[22px] font-extrabold text-orange-deep">֏</span>
        </div>
        <div className="mt-1.5 text-[12px] text-navy-soft font-semibold">
          across <span className="text-navy font-extrabold">6 deals</span> · top 12% of shoppers
        </div>
        <div className="mt-3 flex items-end gap-0.5 h-5">
          {[30, 42, 38, 58, 50, 72, 65, 88, 80, 100].map((h, i) => (
            <motion.i key={i} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.32 + i * 0.04, duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }} style={{ height: `${h}%`, transformOrigin: "bottom" }} className="block w-1.5 rounded-sm">
              <div className="w-full h-full rounded-sm" style={{ background: "linear-gradient(180deg, #FF8540, #DC4F0E)" }} />
            </motion.i>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================ SHARED SECTION HEADER (consistent X for ALL sections) */

function SectionHeader({ title, count, label, onRefresh }: { title: string; accent?: boolean; count?: number; label?: string; onRefresh?: boolean }) {
  const [spinning, setSpinning] = useState(false);
  return (
    <div className="flex items-center justify-between px-4 pb-3">
      <h2 className="font-display font-extrabold text-[20px] tracking-[-0.025em] text-navy leading-none">{title}</h2>
      <div className="flex items-center gap-2">
        {count != null && (
          <span className="inline-flex items-baseline gap-1 px-2 py-1 rounded-full bg-navy/5 text-[10px] font-bold text-navy">
            <span className="tnum">{fmt(count)}</span>
            <span className="text-navy-mute font-semibold">{label ?? "items"}</span>
          </span>
        )}
        {onRefresh && (
          <button onClick={() => { setSpinning(true); setTimeout(() => setSpinning(false), 700); }} aria-label="Refresh" className="grid place-items-center w-7 h-7 rounded-full bg-white text-navy-soft shadow-[var(--shadow-card)] active:scale-90 spring transition-transform">
            <motion.div animate={spinning ? { rotate: 360 } : { rotate: 0 }} transition={{ duration: 0.65, ease: [0.34, 1.56, 0.64, 1] }}>
              <Refresh w={14} />
            </motion.div>
          </button>
        )}
      </div>
    </div>
  );
}

/* Horizontal row wrapper — guarantees 16px side padding via inline style (Tailwind px-4 was being lost under overflow scrolling) */
function Row({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex gap-3 overflow-x-auto overflow-y-hidden no-scrollbar"
      style={{
        paddingLeft: 16,
        paddingRight: 16,
        paddingBottom: 8,
        touchAction: "pan-x",
        scrollPaddingLeft: 16,
      }}
    >
      {children}
    </div>
  );
}

/* ============================================================ 1. MY OFFERS (testimonials) */

function MyOffersSection({ onCTA }: { onCTA: () => void }) {
  return (
    <section className="pt-5 pb-3">
      <SectionHeader title="My Offers" accent count={1284} label="this week" />
      <p className="px-4 pb-3 text-[12.5px] text-navy-soft leading-relaxed font-medium">
        Real Bidygo shoppers, real deals.
        <span className="text-navy font-bold"> Offer your price too.</span>
      </p>

      <Row>
        {TESTIMONIALS.map((t, i) => {
          const saved = t.listed - t.approved;
          return (
            <motion.article key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.06, ease: [0.34, 1.56, 0.64, 1] }} className="snap-start flex-shrink-0 w-[232px] bg-white rounded-[18px] p-3.5 shadow-[var(--shadow-card)] overflow-hidden">
              <div className="flex items-center gap-2.5">
                <div className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-white shadow-[var(--shadow-card)] flex-shrink-0">
                  <Image src={t.avatar} alt={t.name} fill sizes="36px" className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display font-extrabold text-[13px] text-navy leading-tight truncate">{t.name}</div>
                  <div className="text-[10px] text-navy-mute font-semibold">{t.role} · {t.ago} ago</div>
                </div>
                <div className="px-1.5 py-0.5 rounded-full bg-pos/15 text-pos text-[9px] font-extrabold tracking-[0.08em] uppercase flex-shrink-0">
                  Won
                </div>
              </div>

              <div className="mt-2.5 text-[11px] text-navy-soft font-semibold truncate">
                Scored <span className="text-navy font-extrabold">{t.brand}</span> · {t.product}
              </div>

              <div className="mt-2 flex items-stretch gap-2">
                <div className="flex-1 text-center bg-cream-deep rounded-lg py-1.5">
                  <div className="text-[8px] font-bold tracking-[0.10em] uppercase text-navy-mute">Listed</div>
                  <div className="font-display font-extrabold text-[11px] text-navy line-through tnum mt-0.5">{fmt(t.listed)} ֏</div>
                </div>
                <div className="text-orange font-display font-black text-[14px] self-center">→</div>
                <div className="flex-1 text-center bg-orange-soft rounded-lg py-1.5">
                  <div className="text-[8px] font-bold tracking-[0.10em] uppercase text-orange-deep/80">Yours</div>
                  <div className="font-display font-extrabold text-[11px] text-orange-deep tnum mt-0.5">{fmt(t.approved)} ֏</div>
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-mist text-center">
                <span className="font-display font-extrabold text-[12.5px] text-pos tnum">Saved {fmt(saved)} ֏</span>
              </div>
            </motion.article>
          );
        })}
      </Row>

      <div className="px-4 mt-3">
        <button onClick={onCTA} className="w-full rounded-full font-display font-extrabold text-white text-[15px] tracking-[-0.01em] inline-flex items-center justify-center gap-2.5 active:scale-[0.98] spring transition-transform" style={{ height: 52, background: "linear-gradient(180deg, var(--color-orange-mid), var(--color-orange))", boxShadow: "var(--shadow-warm), inset 0 -2px 0 rgb(0 0 0 / 0.06), inset 0 1px 0 rgb(255 255 255 / 0.3)" }}>
          <Handshake w={18} /> Make your first offer
        </button>
      </div>
    </section>
  );
}

/* ============================================================ 2. MY WISHLIST (empty state) */

function MyWishlistSection() {
  return (
    <section className="pt-5 pb-3">
      <SectionHeader title="My Wishlist" accent />
      <div className="px-4">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }} className="bg-white rounded-[22px] p-4 shadow-[var(--shadow-card)] flex items-center gap-4 overflow-hidden">
          <div className="w-14 h-14 rounded-2xl bg-orange-soft text-orange-deep grid place-items-center flex-shrink-0">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-7-4.5-9-9C1 7 5 4 8 5.5 10 6.4 12 9 12 9s2-2.6 4-3.5C19 4 23 7 21 12c-2 4.5-9 9-9 9z" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-display font-extrabold text-[15px] text-navy">Start your wishlist</div>
            <div className="text-[11.5px] text-navy-soft font-medium leading-snug mt-0.5">Save the things you actually want.</div>
            <button className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-extrabold text-orange-deep">
              Add to Wishlist
              <Ic d="m9 18 6-6-6-6" w={12} sw={3} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================ 3. MY NETWORK (empty state) */

function MyNetworkSection() {
  return (
    <section className="pt-5 pb-3">
      <SectionHeader title="My Network" accent />
      <div className="px-4">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white rounded-[22px] p-4 shadow-[var(--shadow-card)] flex items-center gap-4 overflow-hidden">
          <div className="w-14 h-14 rounded-2xl text-white grid place-items-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #C5A6E4, #7B5AB8)" }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="8" r="3.2" />
              <circle cx="17" cy="9" r="2.5" />
              <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 20c0-2.5 1.6-4.7 4-5.5" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-display font-extrabold text-[15px] text-navy">Build your friend network</div>
            <div className="text-[11.5px] text-navy-soft font-medium leading-snug mt-0.5">Share wishlists. Make gifting easy.</div>
            <button className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-extrabold text-orange-deep">
              Invite via Messengers
              <Ic d="m9 18 6-6-6-6" w={12} sw={3} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================ 4. FOR YOU */

function ForYouSection() {
  return (
    <section className="pt-5 pb-3">
      <SectionHeader title="For You" accent onRefresh />
      <Row>
        {FOR_YOU.map((p, i) => (
          <motion.article key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05, ease: [0.34, 1.56, 0.64, 1] }} whileTap={{ scale: 0.97 }} className={`snap-start flex-shrink-0 w-[164px] bg-white rounded-[18px] overflow-hidden shadow-[var(--shadow-card)] cursor-pointer relative ${p.pending ? "ring-2 ring-orange" : ""}`}>
            <div className="relative aspect-square">
              <Image src={p.img} alt={p.name} fill sizes="164px" className="object-cover" />
              <div className="absolute top-2 left-2 w-7 h-7 bg-white rounded-full grid place-items-center font-display font-extrabold text-[10px] text-navy shadow-md">{p.partner}</div>
              {p.pending ? (
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-orange text-white font-display font-extrabold text-[9px] tracking-[0.06em] uppercase shadow-[var(--shadow-warm)] flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-white animate-pulse" /> Pending
                </div>
              ) : (
                <button className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 grid place-items-center text-navy shadow-md">
                  <Heart />
                </button>
              )}
            </div>
            <div className="p-2.5">
              <div className="text-[11.5px] font-semibold leading-tight text-navy line-clamp-2 h-[28px] overflow-hidden">{p.name}</div>
              {p.pending && p.yourOffer ? (
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-[10px] text-navy-mute line-through font-semibold tnum">{fmt(p.price)} ֏</span>
                  <span className="font-display font-extrabold text-[14px] text-orange-deep tnum">{fmt(p.yourOffer)} ֏</span>
                </div>
              ) : (
                <div className="mt-1 font-display font-extrabold text-[15px] text-navy tnum truncate">
                  {fmt(p.price)} <span className="text-navy-mute text-[11px] font-bold">֏</span>
                  {p.was && <span className="ml-1 text-[10px] text-navy-mute line-through font-semibold">{fmt(p.was)}</span>}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </Row>
    </section>
  );
}

/* ============================================================ 5. TRENDING */

function TrendingSection() {
  return (
    <section className="pt-5 pb-3">
      <SectionHeader title="Trending" accent count={24} label="hot now" />
      <Row>
        {TRENDING.map((p, i) => (
          <motion.article key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} whileTap={{ scale: 0.97 }} className="snap-start flex-shrink-0 w-[164px] bg-white rounded-[18px] overflow-hidden shadow-[var(--shadow-card)]">
            <div className="relative aspect-square">
              <Image src={p.img} alt={p.name} fill sizes="164px" className="object-cover" />
              <div className="absolute top-2 left-2 w-7 h-7 bg-white rounded-full grid place-items-center font-display font-extrabold text-[10px] text-navy shadow-md">{p.partner}</div>
              <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-full bg-orange text-white font-display font-extrabold text-[10px] flex items-center gap-1 tnum" style={{ boxShadow: "0 2px 8px rgb(255 106 31 / 0.4)" }}>🔥 {p.rank}</div>
            </div>
            <div className="p-2.5">
              <div className="text-[9px] font-bold uppercase tracking-[0.08em] text-navy-mute truncate">{p.brand}</div>
              <div className="text-[11.5px] font-semibold text-navy leading-tight mt-0.5 line-clamp-2 h-[28px] overflow-hidden">{p.name}</div>
              <div className="mt-1 font-display font-extrabold text-[15px] text-navy tnum truncate">{fmt(p.price)} <span className="text-navy-mute text-[11px]">֏</span></div>
            </div>
          </motion.article>
        ))}
      </Row>
    </section>
  );
}

/* ============================================================ PARTNER STORES (real logos via Google favicons) */

function PartnerStoresSection() {
  return (
    <section className="pt-5 pb-3">
      <SectionHeader title="Partner stores" count={18} label="stores" />
      <Row>
        {PARTNERS.map((p, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.04, ease: [0.34, 1.56, 0.64, 1] }} whileTap={{ scale: 0.93 }} className="snap-start flex-shrink-0 flex flex-col items-center gap-1.5 cursor-pointer">
            <div className="w-[68px] h-[68px] bg-white rounded-2xl shadow-[var(--shadow-card)] grid place-items-center p-2.5 overflow-hidden">
              <Logo domain={p.domain} alt={p.name} />
            </div>
            <div className="text-[10.5px] font-semibold text-navy-soft italic">{p.name}</div>
          </motion.div>
        ))}
      </Row>
    </section>
  );
}

/* ============================================================ CATEGORIES */

function CategoriesSection() {
  return (
    <section className="pt-5 pb-3 px-4">
      <SectionHeader title="Categories" count={22} label="total" />
      <div className="grid grid-cols-2 gap-2.5">
        {CATEGORIES.map((c, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.4 }} whileTap={{ scale: 0.97 }} className="relative aspect-[1.4] rounded-[18px] overflow-hidden shadow-[var(--shadow-card)] cursor-pointer">
            <Image src={c.img} alt={c.name} fill sizes="170px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
            <div className="absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded-full bg-white/95 text-navy text-[10px] font-extrabold tnum">{fmt(c.count)}</div>
            <div className="absolute bottom-3 left-3 text-white font-display font-extrabold text-[16px] tracking-[-0.02em]">{c.name}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* CategoriesSection above already has px-4 wrapper — but SectionHeader inside also adds px-4. Fix by lifting header out: */

function CategoriesSectionFixed() {
  return (
    <section className="pt-5 pb-3">
      <SectionHeader title="Categories" count={22} label="total" />
      <div className="grid grid-cols-2 gap-2.5 px-4">
        {CATEGORIES.map((c, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.4 }} whileTap={{ scale: 0.97 }} className="relative aspect-[1.4] rounded-[18px] overflow-hidden shadow-[var(--shadow-card)] cursor-pointer">
            <Image src={c.img} alt={c.name} fill sizes="170px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
            <div className="absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded-full bg-white/95 text-navy text-[10px] font-extrabold tnum">{fmt(c.count)}</div>
            <div className="absolute bottom-3 left-3 text-white font-display font-extrabold text-[16px] tracking-[-0.02em]">{c.name}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================ MARKETPLACES HUB (Coming Soon, real logos) */

function MarketplacesHubSection() {
  return (
    <section className="pt-5 pb-3">
      <div className="flex items-center justify-between px-4 pb-1">
        <h2 className="font-display font-extrabold text-[20px] tracking-[-0.025em] text-navy leading-none">Marketplaces Hub</h2>
        <span className="px-2 py-1 rounded-full bg-orange text-white font-display font-extrabold text-[9px] tracking-[0.08em] uppercase shadow-[var(--shadow-warm)]">
          Coming Soon
        </span>
      </div>
      <p className="px-4 pb-3 text-[12px] text-navy-soft font-medium">Track Amazon, WB, eBay & more</p>
      <div className="px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }} className="rounded-[22px] overflow-hidden shadow-[var(--shadow-card-hi)] relative p-3.5" style={{ background: "linear-gradient(160deg, #FFFFFF 0%, #FAF6F0 100%)" }}>
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full opacity-40" style={{ background: "radial-gradient(circle, var(--color-peach-deep), transparent 60%)" }} />
          <div className="absolute -left-16 bottom-0 w-48 h-48 rounded-full opacity-35" style={{ background: "radial-gradient(circle, #DCC4E8, transparent 60%)" }} />
          <div className="relative">
            <div className="grid grid-cols-3 gap-2.5">
              {MARKETPLACES.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }} className="bg-white rounded-2xl p-3 grid place-items-center aspect-square shadow-sm border border-mist/60 overflow-hidden">
                  <Logo domain={m.domain} alt={m.name} />
                </motion.div>
              ))}
            </div>
            <div className="mt-3 text-center text-[11.5px] text-navy-soft font-medium">
              Get notified when it launches.
              <button className="ml-1.5 text-orange-deep font-extrabold inline-flex items-center gap-1">
                Notify me <Ic d="m9 18 6-6-6-6" w={11} sw={3} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================ WALLET (Coming Soon) */

function WalletComingSoonSection() {
  return (
    <section className="pt-5 pb-4">
      <div className="flex items-center justify-between px-4 pb-1">
        <h2 className="font-display font-extrabold text-[20px] tracking-[-0.025em] text-navy leading-none">Wallet</h2>
        <span className="px-2 py-1 rounded-full bg-orange text-white font-display font-extrabold text-[9px] tracking-[0.08em] uppercase shadow-[var(--shadow-warm)]">
          Coming Soon
        </span>
      </div>
      <p className="px-4 pb-3 text-[12px] text-navy-soft font-medium">Earn Go as you shop at partners</p>
      <div className="px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="rounded-[22px] p-4 text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-deepest) 100%)", boxShadow: "var(--shadow-elev)" }}>
          <div className="absolute -right-10 -bottom-16 w-56 h-56 rounded-full" style={{ background: "radial-gradient(circle, rgb(255 106 31 / 0.35), transparent 60%)", filter: "blur(2px)" }} />
          <div className="absolute -left-12 -top-10 w-48 h-48 rounded-full opacity-50" style={{ background: "radial-gradient(circle, rgb(201 154 74 / 0.30), transparent 65%)" }} />
          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15">
              <span className="bg-orange text-white px-2 py-0.5 rounded-full text-[10px] font-display font-extrabold">Go</span>
              <span className="text-[11px] font-bold text-white/85">Bidygo reward currency</span>
            </div>
            <h4 className="mt-2.5 font-display font-extrabold text-[18px] tracking-[-0.02em]">Start your rewards journey</h4>
            <p className="mt-1 text-[11.5px] text-white/65 font-medium leading-relaxed">
              Shop at partners, earn Go. Climb tiers. Unlock perks.
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[{ t: "Bronze", c: "rgb(201 154 74 / 0.35)", b: "Free" }, { t: "Silver", c: "rgb(180 184 200 / 0.50)", b: "+ 5%" }, { t: "Gold", c: "rgb(255 215 100 / 0.35)", b: "+ 12%" }].map((tier, i) => (
                <div key={i} className="rounded-xl p-2 text-center border border-white/10" style={{ background: `radial-gradient(120% 80% at 50% 0%, ${tier.c}, transparent 70%)` }}>
                  <div className="text-[10px] font-display font-extrabold text-white">{tier.t}</div>
                  <div className="text-[9px] text-white/55 font-bold mt-0.5">{tier.b}</div>
                </div>
              ))}
            </div>
            <button className="mt-3 w-full h-10 rounded-full bg-white text-navy font-display font-extrabold text-[12px] active:scale-[0.98] spring transition-transform">
              Notify me at launch
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================ TAB BAR */

function TabBar({ active, onChange }: { active: string; onChange: (k: string) => void }) {
  return (
    <div className="absolute left-0 right-0 bottom-0 h-[84px] z-30 pt-2 px-3" style={{ background: "linear-gradient(180deg, rgba(250,246,240,0) 0%, var(--color-cream) 30%)" }}>
      <div className="relative h-[66px] bg-white rounded-[32px] shadow-[var(--shadow-card-hi)] flex items-center justify-around">
        <button onClick={() => onChange("home")} className="w-14 flex flex-col items-center gap-0.5 text-[9px] font-extrabold uppercase tracking-[0.05em] spring transition-colors" style={{ color: active === "home" ? "var(--color-orange)" : "var(--color-navy-mute)" }}>
          <div className="font-display font-black text-[16px] tracking-[-0.04em] leading-none" style={{ color: active === "home" ? "var(--color-orange)" : "var(--color-navy)" }}>B!</div>
          <span>Home</span>
        </button>
        <button onClick={() => onChange("products")} className="w-14 flex flex-col items-center gap-0.5 text-[9px] font-extrabold uppercase tracking-[0.05em]" style={{ color: active === "products" ? "var(--color-orange)" : "var(--color-navy-mute)" }}>
          <Ic d="m20 7-8-4-8 4 8 4 8-4zM4 12l8 4 8-4M4 17l8 4 8-4" w={20} />
          <span>Products</span>
        </button>
        <div className="w-[78px] flex items-center justify-center">
          <button onClick={() => onChange("scan")} className="relative w-[56px] h-[56px] rounded-full grid place-items-center text-white -mt-5 active:scale-95 spring transition-transform" style={{ background: "linear-gradient(180deg, #2A2F55, var(--color-navy-deepest))", boxShadow: "0 12px 30px rgb(15 19 42 / 0.40)" }}>
            <span className="absolute inset-[-6px] rounded-full -z-10 animate-pulse" style={{ background: "radial-gradient(circle, rgb(255 106 31 / 0.30), transparent 70%)" }} />
            <Ic d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 9v6M11 9v6M15 9v6" w={22} />
          </button>
        </div>
        <button onClick={() => onChange("offers")} className="w-14 flex flex-col items-center gap-0.5 text-[9px] font-extrabold uppercase tracking-[0.05em]" style={{ color: active === "offers" ? "var(--color-orange)" : "var(--color-navy-mute)" }}>
          <PriceTag w={20} />
          <span>Offers</span>
        </button>
        <button onClick={() => onChange("wallet")} className="w-14 flex flex-col items-center gap-0.5 text-[9px] font-extrabold uppercase tracking-[0.05em]" style={{ color: active === "wallet" ? "var(--color-orange)" : "var(--color-navy-mute)" }}>
          <Ic d="M5.5 8h13l-.8 11a2.5 2.5 0 0 1-2.5 2.3H8.8A2.5 2.5 0 0 1 6.3 19L5.5 8zM9 8V6a3 3 0 0 1 6 0v2" w={20} />
          <span>Wallet</span>
        </button>
      </div>
    </div>
  );
}

/* ============================================================ PAGE */

export default function Page() {
  const [tab, setTab] = useState("home");

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="phone">
        <div className="notch" />
        <div className="relative w-full h-full rounded-[44px] max-sm:rounded-none overflow-hidden bg-cream flex flex-col">
          <StatusBar />
          <TopBar />

          <AnimatePresence mode="wait">
            {tab === "home" ? (
              <motion.div key="home" className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar pb-[88px]">
                <HeroCarousel />
                <SavingsTicker />

                <MyOffersSection onCTA={() => alert("Make-Offer screen — coming next.")} />
                <PartnerStoresSection />
                <MyWishlistSection />
                <MyNetworkSection />
                <ForYouSection />
                <TrendingSection />
                <CategoriesSectionFixed />
                <MarketplacesHubSection />
                <WalletComingSoonSection />

                <div className="h-2" />
              </motion.div>
            ) : (
              <motion.div key={tab} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }} className="flex-1 flex items-center justify-center px-8 pb-[88px]">
                <div className="text-center">
                  <div className="text-[56px] mb-2">{tab === "products" ? "🏷️" : tab === "scan" ? "📷" : tab === "offers" ? "🤝" : "💳"}</div>
                  <div className="font-display font-extrabold text-[20px] text-navy capitalize">{tab}</div>
                  <div className="mt-1.5 text-[13px] text-navy-soft font-medium max-w-[28ch] mx-auto">Out of scope for this homepage prototype. Tap Home to return.</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <TabBar active={tab} onChange={setTab} />
        </div>
      </div>
    </main>
  );
}
