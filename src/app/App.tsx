import { useState } from "react";
import { ShoppingBag, Star, ArrowRight, Heart, Truck, Leaf, Sparkles, Menu, X } from "lucide-react";
import { motion } from "motion/react";

const NAV_LINKS = ["New Arrivals", "Girls", "Boys", "Babies", "Sale"];

const PRODUCTS = [
  {
    id: 1,
    name: "Sunshine Pinafore",
    price: "$38",
    tag: "New",
    color: "#FFD23F",
    imgId: "photo-1519457431-44ccd64a579b",
    sizes: ["2Y", "3Y", "4Y", "5Y"],
  },
  {
    id: 2,
    name: "Rainbow Stripe Tee",
    price: "$24",
    tag: "Bestseller",
    color: "#FF6B47",
    imgId: "photo-1503919545889-aef636e10ad4",
    sizes: ["1Y", "2Y", "3Y", "4Y"],
  },
  {
    id: 3,
    name: "Cozy Dino Hoodie",
    price: "$52",
    tag: "New",
    color: "#B8E8D4",
    imgId: "photo-1515488764276-beab7607c1e6",
    sizes: ["3Y", "4Y", "5Y", "6Y"],
  },
  {
    id: 4,
    name: "Petal Bloom Dress",
    price: "$44",
    tag: "Low Stock",
    color: "#F9C6D0",
    imgId: "photo-1518831959646-742c3a14ebf7",
    sizes: ["2Y", "3Y", "4Y"],
  },
];

const VALUES = [
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Organically Made",
    desc: "Every piece is crafted from GOTS-certified organic cotton — kind to little skin, gentle on the planet.",
  },
  {
    icon: <Truck className="w-6 h-6" />,
    title: "Free Returns Always",
    desc: "Sizes run tricky with growing kids. Return or exchange anything, free of charge, no questions asked.",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Built to Last",
    desc: "Reinforced seams, double stitching, and colorfast dyes so your favourites survive the next sibling too.",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Designed for Play",
    desc: "Elastic waistbands, flat seams, tagless labels — because comfort is the first rule of childhood.",
  },
];

const REVIEWS = [
  {
    name: "Mia T.",
    rating: 5,
    text: "My daughter refuses to wear anything else. The colours are so vivid and the fabric washes beautifully after muddy adventures.",
    product: "Sunshine Pinafore",
  },
  {
    name: "Oliver R.",
    rating: 5,
    text: "Sizing was spot on with the guide. The hoodie has survived 40+ washes and still looks brand new — amazing quality.",
    product: "Cozy Dino Hoodie",
  },
  {
    name: "Priya S.",
    rating: 5,
    text: "The fabrics are buttery soft. My son with sensitive skin finally has clothes he doesn't want to rip off.",
    product: "Rainbow Stripe Tee",
  },
];

function TagBadge({ label, color }: { label: string; color: string }) {
  const styles: Record<string, string> = {
    New: "bg-[#FFD23F] text-[#2D1B0E]",
    Bestseller: "bg-[#FF6B47] text-white",
    "Low Stock": "bg-[#F9C6D0] text-[#7A2040]",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles[label] || "bg-muted text-foreground"}`}>
      {label}
    </span>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleWishlist = (id: number) =>
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background font-[\'DM_Sans\',sans-serif] overflow-x-hidden">

      {/* ── NAV ── */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 shrink-0">
            <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white text-base leading-none" style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700 }}>t</span>
            </span>
            <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700 }} className="text-xl text-foreground tracking-tight">
              tinier<span className="text-primary">.</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <a key={l} href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                {l}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#e85a38] transition-colors">
              <ShoppingBag className="w-4 h-4" /> Shop Now
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-full hover:bg-muted transition-colors">
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-background border-t border-border px-5 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <a key={l} href="#" className="text-sm font-medium text-foreground">
                {l}
              </a>
            ))}
            <button className="flex items-center justify-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2.5 rounded-full w-full">
              <ShoppingBag className="w-4 h-4" /> Shop Now
            </button>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden">
        {/* background blobs */}
        <div className="absolute top-[-80px] right-[-120px] w-[500px] h-[500px] rounded-full bg-[#FFD23F] opacity-20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-60px] left-[-80px] w-[380px] h-[380px] rounded-full bg-primary opacity-15 blur-3xl pointer-events-none" />
        <div className="absolute top-[40%] left-[35%] w-[260px] h-[260px] rounded-full bg-secondary opacity-30 blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-[#FFD23F] text-[#2D1B0E] text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Summer 2025 Collection is Here
            </div>
            <h1
              style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, lineHeight: 1.1 }}
              className="text-5xl md:text-6xl lg:text-7xl text-foreground mb-6"
            >
              Clothes that{" "}
              <span className="relative inline-block text-primary">
                keep up
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 240 12" fill="none">
                  <path d="M4 8 Q60 2 120 7 Q180 12 236 6" stroke="#FFD23F" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>{" "}
              with them.
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-md leading-relaxed mb-8">
              Organic, colourful, and built for every tumble, puddle, and adventure. Sizes 0–8Y, designed with love for the wildest years.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-[#e85a38] transition-colors text-sm">
                Shop the Collection <ArrowRight className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 border border-border text-foreground font-semibold px-6 py-3 rounded-full hover:bg-muted transition-colors text-sm">
                Size Guide
              </button>
            </div>
            <div className="flex items-center gap-6 mt-10 pt-8 border-t border-border">
              <div>
                <p style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700 }} className="text-2xl text-foreground">12k+</p>
                <p className="text-xs text-muted-foreground">Happy families</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700 }} className="text-2xl text-foreground">4.9★</p>
                <p className="text-xs text-muted-foreground">Average rating</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700 }} className="text-2xl text-foreground">100%</p>
                <p className="text-xs text-muted-foreground">Organic cotton</p>
              </div>
            </div>
          </div>

          {/* hero image collage */}
          <div className="relative h-[420px] md:h-[520px] hidden md:block">
            <div className="absolute top-0 right-8 w-56 h-72 rounded-3xl overflow-hidden shadow-xl rotate-2 bg-muted">
              <img
                src="https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400&h=560&fit=crop&auto=format"
                alt="Child in bright yellow dress laughing"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 w-48 h-64 rounded-3xl overflow-hidden shadow-xl -rotate-3 bg-muted">
              <img
                src="https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=380&h=500&fit=crop&auto=format"
                alt="Kids playing outdoors in colourful clothes"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute top-16 left-16 w-40 h-52 rounded-3xl overflow-hidden shadow-lg rotate-1 bg-muted">
              <img
                src="https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=320&h=420&fit=crop&auto=format"
                alt="Baby in soft organic outfit"
                className="w-full h-full object-cover"
              />
            </div>
            {/* floating badge */}
            <div className="absolute top-4 left-4 bg-white shadow-lg rounded-2xl px-3 py-2.5 flex items-center gap-2">
              <span className="text-lg">🌿</span>
              <div>
                <p className="text-xs font-semibold text-foreground leading-tight">100% Organic</p>
                <p className="text-[10px] text-muted-foreground">GOTS certified</p>
              </div>
            </div>
            <div className="absolute bottom-12 right-0 bg-[#FFD23F] shadow-lg rounded-2xl px-3 py-2.5">
              <p className="text-xs font-semibold text-foreground">Free shipping</p>
              <p className="text-[10px] text-foreground/70">on orders over $60</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── ANNOUNCEMENT BAR ── */}
      <div className="bg-primary py-2.5 overflow-hidden">
        <div className="flex gap-12 animate-[marquee_18s_linear_infinite] whitespace-nowrap">
          {Array(6).fill(null).map((_, i) => (
            <span key={i} className="text-white text-sm font-medium flex items-center gap-3">
              <span>🎉 Summer Sale — up to 30% off</span>
              <span className="opacity-50">·</span>
              <span>🚚 Free returns on all orders</span>
              <span className="opacity-50">·</span>
              <span>🌿 Made with organic cotton</span>
              <span className="opacity-50">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Just In</p>
            <h2
              style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, lineHeight: 1.15 }}
              className="text-4xl md:text-5xl text-foreground"
            >
              New this season
            </h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
            View all <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {PRODUCTS.map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group bg-card rounded-3xl overflow-hidden border border-border cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden" style={{ backgroundColor: p.color + "33" }}>
                <img
                  src={`https://images.unsplash.com/${p.imgId}?w=400&h=530&fit=crop&auto=format`}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <TagBadge label={p.tag} color={p.color} />
                </div>
                <button
                  onClick={() => toggleWishlist(p.id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                >
                  <Heart
                    className="w-4 h-4 transition-colors"
                    fill={wishlist.includes(p.id) ? "#FF6B47" : "none"}
                    stroke={wishlist.includes(p.id) ? "#FF6B47" : "currentColor"}
                  />
                </button>
              </div>
              <div className="p-4">
                <p style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600 }} className="text-base text-foreground mb-1">
                  {p.name}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-primary">{p.price}</span>
                  <div className="flex gap-1">
                    {p.sizes.map((s) => (
                      <span key={s} className="text-[10px] font-medium bg-muted text-muted-foreground px-1.5 py-0.5 rounded-md">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="w-full text-xs font-semibold bg-foreground text-white py-2 rounded-xl hover:bg-primary transition-colors">
                  Add to bag
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── BRAND VALUES ── */}
      <section className="bg-[#2D1B0E] py-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-primary opacity-10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-[#FFD23F] uppercase tracking-widest mb-3">Why parents love us</p>
            <h2
              style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700 }}
              className="text-4xl md:text-5xl text-white"
            >
              Made with intention.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-colors"
              >
                <div className="w-11 h-11 rounded-2xl bg-primary/20 text-[#FF6B47] flex items-center justify-center mb-5">
                  {v.icon}
                </div>
                <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600 }} className="text-lg text-white mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIFESTYLE BANNER ── */}
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="rounded-[2rem] overflow-hidden relative bg-muted min-h-[380px] md:min-h-[480px] flex items-center">
          <img
            src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=1400&h=700&fit=crop&auto=format"
            alt="Children playing happily in colourful outdoor setting"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2D1B0E]/80 via-[#2D1B0E]/40 to-transparent" />
          <div className="relative z-10 px-10 md:px-16 max-w-xl">
            <div className="inline-flex items-center gap-2 bg-[#FFD23F] text-[#2D1B0E] text-xs font-semibold px-3.5 py-1.5 rounded-full mb-5">
              🌞 Summer 2025
            </div>
            <h2
              style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, lineHeight: 1.1 }}
              className="text-4xl md:text-5xl text-white mb-5"
            >
              Dress them for every{" "}
              <span className="text-[#FFD23F]">great day.</span>
            </h2>
            <p className="text-white/75 text-sm md:text-base leading-relaxed mb-7">
              From early morning chaos to late-evening adventures — our summer range has them covered in soft, breathable, organic cotton from sunrise to starlight.
            </p>
            <button className="flex items-center gap-2 bg-white text-foreground font-semibold px-6 py-3 rounded-full hover:bg-[#FFD23F] transition-colors text-sm">
              Explore the Range <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="bg-muted py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Reviews</p>
            <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700 }} className="text-4xl md:text-5xl text-foreground">
              Parents say it best.
            </h2>
            <div className="flex items-center justify-center gap-1 mt-4">
              {Array(5).fill(null).map((_, i) => <Star key={i} className="w-5 h-5 fill-[#FFD23F] stroke-[#FFD23F]" />)}
              <span className="ml-2 text-sm font-semibold text-foreground">4.9 · 2,400+ reviews</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <div key={i} className="bg-card rounded-3xl p-7 border border-border flex flex-col gap-4">
                <div className="flex gap-1">
                  {Array(r.rating).fill(null).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#FFD23F] stroke-[#FFD23F]" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">&ldquo;{r.text}&rdquo;</p>
                <div>
                  <p className="text-sm font-semibold text-foreground">{r.name}</p>
                  <p className="text-xs text-muted-foreground">Verified buyer · {r.product}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="bg-primary rounded-[2rem] px-8 md:px-16 py-16 relative overflow-hidden text-center">
          <div className="absolute top-[-60px] left-[-60px] w-64 h-64 rounded-full bg-white opacity-5 pointer-events-none" />
          <div className="absolute bottom-[-40px] right-[-40px] w-48 h-48 rounded-full bg-[#FFD23F] opacity-20 pointer-events-none" />
          <p className="text-3xl mb-2 relative z-10">🎁</p>
          <h2
            style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700 }}
            className="text-3xl md:text-4xl text-white mb-3 relative z-10"
          >
            10% off your first order
          </h2>
          <p className="text-white/75 text-sm md:text-base mb-8 relative z-10">
            Join 12,000+ parents who get early access to new drops, size alerts, and exclusive offers.
          </p>
          {submitted ? (
            <div className="relative z-10 bg-white/20 text-white font-semibold px-8 py-3.5 rounded-full inline-block">
              🎉 You're in! Check your inbox.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto relative z-10">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-white/15 text-white placeholder:text-white/50 border border-white/20 rounded-full px-5 py-3 text-sm outline-none focus:bg-white/25 transition-colors"
              />
              <button
                type="submit"
                className="bg-[#FFD23F] text-[#2D1B0E] font-semibold px-6 py-3 rounded-full text-sm hover:bg-yellow-300 transition-colors shrink-0"
              >
                Claim my 10%
              </button>
            </form>
          )}
          <p className="text-white/40 text-xs mt-4 relative z-10">No spam, ever. Unsubscribe any time.</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-border bg-background">
        <div className="max-w-7xl mx-auto px-5 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
                <span className="text-white text-sm leading-none" style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700 }}>t</span>
              </span>
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700 }} className="text-lg text-foreground">
                tinier<span className="text-primary">.</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px]">
              Organic children's clothing made for curious, messy, beautiful little lives.
            </p>
          </div>
          {[
            { heading: "Shop", links: ["New Arrivals", "Girls", "Boys", "Babies & Toddlers", "Sale"] },
            { heading: "Help", links: ["Size Guide", "Shipping & Returns", "FAQ", "Contact Us"] },
            { heading: "Company", links: ["Our Story", "Sustainability", "Press", "Careers"] },
          ].map((col) => (
            <div key={col.heading}>
              <p className="text-xs font-semibold text-foreground uppercase tracking-widest mb-4">{col.heading}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-5 py-5 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">© 2025 Tinier. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Cookie Policy"].map((l) => (
              <a key={l} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
