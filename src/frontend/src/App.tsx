import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { MenuCategory, RestaurantInfo } from "./backend";
import { useActor } from "./hooks/useActor";

// ─────────────────────────────────────────────────────────────────────────────
// FALLBACK DATA
// ─────────────────────────────────────────────────────────────────────────────
const FALLBACK_DATA: RestaurantInfo = {
  name: "The Crunchy Fry",
  phoneNumber: "9730078286",
  location: "Nashik, India",
  ramadanSpecials: [
    "Chicken Samosa",
    "Momos",
    "Chicken Zinger Burger",
    "Chicken Cheese Roll",
    "Crispy Chicken Lollipop",
    "Fish Fingers",
  ],
  menuCategories: [
    {
      categoryName: "Non-Veg",
      items: [
        { name: "Chicken Zinger Burger", price: BigInt(100) },
        { name: "Chicken Sandwich", price: BigInt(110) },
        { name: "Crunchy Fried Chicken Lollipop (6 pcs)", price: BigInt(160) },
        { name: "Chicken Popcorn", price: BigInt(140) },
        { name: "Chicken Stick Kabab (8 pcs)", price: BigInt(140) },
        { name: "Chicken Nuggets (8 pcs)", price: BigInt(170) },
        { name: "Crispy Chicken Broast (4 pcs)", price: BigInt(130) },
        { name: "Chilli Cheese Chicken (4 sticks)", price: BigInt(160) },
        { name: "Chicken Wrap", price: BigInt(100) },
      ],
    },
    {
      categoryName: "Veg",
      items: [
        { name: "Veg Burger", price: BigInt(80) },
        { name: "Veg Sandwich", price: BigInt(100) },
        { name: "Cheese Garlic Bread", price: BigInt(80) },
        { name: "Crispy Paneer Fingers (8 pcs)", price: BigInt(180) },
        { name: "Paneer Wrap", price: BigInt(130) },
        { name: "Soya Chaap Kabab", price: BigInt(100) },
        { name: "Potato Cheese Shots (8 pcs)", price: BigInt(150) },
      ],
    },
    {
      categoryName: "Pizza",
      items: [
        { name: "Cheese Only Pizza", price: BigInt(100) },
        { name: "Veg Pizza", price: BigInt(110) },
        { name: "Paneer Pizza", price: BigInt(130) },
        { name: "Chicken Pizza", price: BigInt(140) },
        { name: "Fish Pizza", price: BigInt(200) },
      ],
    },
    {
      categoryName: "French Fries",
      items: [
        { name: "Salted Fries", price: BigInt(80) },
        { name: "Peri-peri Fries", price: BigInt(90) },
        { name: "Cheese Fries", price: BigInt(120) },
      ],
    },
    {
      categoryName: "Fish Special",
      items: [
        { name: "Fish Burger", price: BigInt(130) },
        { name: "Fish Popcorn", price: BigInt(170) },
        { name: "Fish Fingers (8 pcs)", price: BigInt(220) },
        { name: "Crispy Prawns Fry (8 pcs)", price: BigInt(280) },
      ],
    },
  ],
};

const RAMADAN_EMOJIS: Record<string, string> = {
  "Chicken Samosa": "🥟",
  Momos: "🥟",
  "Chicken Zinger Burger": "🍔",
  "Chicken Cheese Roll": "🌯",
  "Crispy Chicken Lollipop": "🍗",
  "Fish Fingers": "🐟",
};

const CATEGORY_CONFIG: Record<string, { emoji: string; slug: string }> = {
  "Non-Veg": { emoji: "🍗", slug: "nonveg" },
  Veg: { emoji: "🥦", slug: "veg" },
  Pizza: { emoji: "🍕", slug: "pizza" },
  "French Fries": { emoji: "🍟", slug: "fries" },
  "Fish Special": { emoji: "🐟", slug: "fish" },
};

// ─────────────────────────────────────────────────────────────────────────────
// SVG DECORATIONS
// ─────────────────────────────────────────────────────────────────────────────
function LanternSVG({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* String */}
      <line x1="30" y1="0" x2="30" y2="10" stroke="#FFD700" strokeWidth="1.5" />
      {/* Top cap */}
      <ellipse cx="30" cy="12" rx="10" ry="3" fill="#b8860b" />
      {/* Main body */}
      <ellipse
        cx="30"
        cy="50"
        rx="18"
        ry="28"
        fill="#1a4a1a"
        stroke="#FFD700"
        strokeWidth="1.5"
      />
      {/* Ribs */}
      {[20, 30, 40, 50, 60, 70, 80].map((y) => (
        <ellipse
          key={y}
          cx="30"
          cy={y}
          rx="18"
          ry="2"
          stroke="#FFD700"
          strokeWidth="0.8"
          fill="none"
          opacity="0.6"
        />
      ))}
      {/* Glow */}
      <ellipse cx="30" cy="50" rx="10" ry="16" fill="#FFD700" opacity="0.12" />
      <ellipse cx="30" cy="50" rx="6" ry="10" fill="#FFD700" opacity="0.08" />
      {/* Bottom cap */}
      <ellipse cx="30" cy="88" rx="10" ry="3" fill="#b8860b" />
      {/* Tassel */}
      <line x1="28" y1="91" x2="26" y2="100" stroke="#FFD700" strokeWidth="1" />
      <line x1="30" y1="91" x2="30" y2="102" stroke="#FFD700" strokeWidth="1" />
      <line x1="32" y1="91" x2="34" y2="100" stroke="#FFD700" strokeWidth="1" />
    </svg>
  );
}

function CrescentMoonSVG({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M50 10 C30 10, 10 28, 10 50 C10 68, 26 80, 44 78 C28 72, 18 58, 18 44 C18 26, 32 12, 50 10Z"
        fill="#FFD700"
        opacity="0.9"
      />
      <circle cx="58" cy="20" r="3" fill="#FFD700" opacity="0.7" />
      <circle cx="65" cy="35" r="2" fill="#FFD700" opacity="0.5" />
      <circle cx="48" cy="8" r="1.5" fill="#FFD700" opacity="0.6" />
    </svg>
  );
}

function StarSVG({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="#FFD700"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 1L12.4 7.6H19.5L13.9 11.7L16.2 18.4L10 14.2L3.8 18.4L6.1 11.7L0.5 7.6H7.6L10 1Z"
        opacity="0.7"
      />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────────────────────────────────────
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero", ocid: "nav.home.link" },
    { label: "Menu", href: "#menu", ocid: "nav.menu.link" },
    { label: "Ramadan Special", href: "#ramadan", ocid: "nav.ramadan.link" },
    { label: "Order Now", href: "#order", ocid: "nav.order.link" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-black/95 backdrop-blur-md shadow-lg shadow-black/50"
          : "bg-brand-black/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2 group"
            data-ocid="nav.home.link"
          >
            <img
              src="/assets/generated/crunchy-fry-logo-transparent.dim_400x400.png"
              alt="The Crunchy Fry Logo"
              className="w-10 h-10 object-contain"
            />
            <span className="font-oswald text-xl font-bold text-brand-yellow tracking-wider uppercase">
              The Crunchy Fry
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={link.ocid}
                className={`nav-link font-outfit text-sm font-medium uppercase tracking-wide pb-0.5 ${
                  link.label === "Order Now"
                    ? "bg-brand-yellow text-brand-black px-4 py-2 rounded font-bold hover:bg-yellow-400 transition-colors duration-200"
                    : "text-white hover:text-brand-yellow"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            data-ocid="nav.toggle"
          >
            <span
              className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            menuOpen ? "max-h-64 pb-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={link.ocid}
                onClick={() => setMenuOpen(false)}
                className={`font-outfit text-sm font-medium uppercase tracking-wide py-2 px-3 rounded transition-colors duration-200 ${
                  link.label === "Order Now"
                    ? "bg-brand-yellow text-brand-black font-bold text-center"
                    : "text-white hover:text-brand-yellow hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HERO SECTION
// ─────────────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-brand-black"
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 60%, rgba(255,215,0,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Decorative diagonal stripe */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top right, #111111 0%, transparent 60%)",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { size: 4, left: "15%", top: "20%", delay: "0s", id: 1 },
          { size: 3, left: "80%", top: "30%", delay: "1s", id: 2 },
          { size: 5, left: "60%", top: "70%", delay: "0.5s", id: 3 },
          { size: 3, left: "30%", top: "75%", delay: "1.5s", id: 4 },
          { size: 4, left: "90%", top: "60%", delay: "0.8s", id: 5 },
        ].map((dot) => (
          <div
            key={dot.id}
            className="absolute rounded-full bg-brand-yellow animate-float"
            style={{
              width: dot.size,
              height: dot.size,
              left: dot.left,
              top: dot.top,
              opacity: 0.3,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl mx-auto">
        {/* Logo */}
        <div className="animate-float">
          <img
            src="/assets/generated/crunchy-fry-logo-transparent.dim_400x400.png"
            alt="The Crunchy Fry"
            className="w-40 h-40 md:w-48 md:h-48 object-contain drop-shadow-[0_0_30px_rgba(255,215,0,0.3)]"
          />
        </div>

        {/* Main heading */}
        <h1 className="font-oswald text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-brand-yellow uppercase tracking-wider yellow-glow">
          The Crunchy Fry
        </h1>

        {/* Subheading */}
        <h2 className="font-oswald text-xl sm:text-2xl md:text-3xl font-semibold text-white uppercase tracking-wide">
          Where Every Bite is a Crunch
        </h2>

        {/* Divider */}
        <div className="flex items-center gap-3 w-full max-w-xs">
          <div className="flex-1 h-px bg-brand-yellow/40" />
          <span className="text-brand-yellow text-lg">✦</span>
          <div className="flex-1 h-px bg-brand-yellow/40" />
        </div>

        {/* Description */}
        <p className="font-outfit text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
          Enjoy crispy burgers, crunchy fried chicken, delicious pizzas, fries,
          and seafood made fresh for every order.
        </p>

        {/* CTA Button */}
        <a
          href="#order"
          data-ocid="hero.primary_button"
          className="cta-btn inline-flex items-center gap-2 bg-brand-yellow text-brand-black font-oswald font-bold text-lg uppercase tracking-wider px-10 py-4 rounded-sm mt-2 hover:bg-yellow-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-yellow"
        >
          <span>Order Now</span>
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>

        {/* Scroll hint */}
        <div className="flex flex-col items-center gap-1 opacity-50 mt-4">
          <span className="font-outfit text-xs text-white/60 uppercase tracking-widest">
            Scroll to explore
          </span>
          <svg
            className="w-4 h-4 text-white/60 animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// RAMADAN SPECIAL SECTION
// ─────────────────────────────────────────────────────────────────────────────
function RamadanSection({ items }: { items: string[] }) {
  const emojis = items.map((item) => RAMADAN_EMOJIS[item] ?? "🍽️");

  return (
    <section
      id="ramadan"
      className="relative py-20 px-4 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0a1a0a 0%, #0d220d 50%, #0a1a0a 100%)",
      }}
    >
      {/* Decorative lanterns and moon */}
      <div className="absolute top-0 left-0 right-0 flex justify-between items-start px-4 sm:px-8 pointer-events-none">
        <LanternSVG className="w-12 h-20 sm:w-16 sm:h-28 opacity-70" />
        <div className="flex items-start gap-4">
          <CrescentMoonSVG className="w-12 h-12 sm:w-16 sm:h-16 mt-2 opacity-80" />
          <StarSVG className="w-5 h-5 mt-6 opacity-60" />
          <StarSVG className="w-4 h-4 mt-2 opacity-40" />
        </div>
        <LanternSVG className="w-12 h-20 sm:w-16 sm:h-28 opacity-70" />
      </div>

      {/* Center hanging lantern */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none">
        <LanternSVG className="w-10 h-16 sm:w-14 sm:h-24 opacity-50" />
      </div>

      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(255,215,0,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 pt-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="text-2xl">☪️</span>
            <span className="font-outfit text-sm uppercase tracking-widest text-green-400/80">
              Holy Month Specials
            </span>
            <span className="text-2xl">☪️</span>
          </div>
          <h2 className="section-title text-brand-yellow mb-3">
            Ramadan Special Menu
          </h2>
          <p className="font-outfit text-white/70 text-lg">
            Celebrating the Holy Month with Special Flavors
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-16 h-px bg-brand-yellow/40" />
            <span className="text-brand-yellow text-sm">✦</span>
            <div className="w-16 h-px bg-brand-yellow/40" />
          </div>
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {items.map((item, index) => (
            <div
              key={item}
              data-ocid={`ramadan.item.${index + 1}`}
              className="ramadan-card flex flex-col items-center gap-3 p-5 sm:p-6 rounded-lg text-center cursor-default"
              style={{
                background: "#0f2a10",
                border: "1.5px solid rgba(255,215,0,0.35)",
                boxShadow: "inset 0 1px 0 rgba(255,215,0,0.08)",
              }}
            >
              <span
                className="text-4xl sm:text-5xl"
                role="img"
                aria-label={item}
              >
                {emojis[index]}
              </span>
              <span className="font-oswald text-sm sm:text-base font-semibold text-white uppercase tracking-wide leading-tight">
                {item}
              </span>
              <div className="w-8 h-px bg-brand-yellow/30" />
              <span className="font-outfit text-xs text-green-400/70 uppercase tracking-wider">
                Special
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MENU ITEM CARD
// ─────────────────────────────────────────────────────────────────────────────
function MenuItemCard({
  name,
  price,
  index,
}: {
  name: string;
  price: bigint;
  index: number;
}) {
  return (
    <div
      data-ocid={`menu.item.${index + 1}`}
      className="menu-card group relative flex flex-col justify-between gap-2 p-4 rounded-md"
      style={{
        background: "#111111",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Hover border overlay */}
      <div
        className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ border: "1.5px solid rgba(255,215,0,0.5)" }}
      />

      <span className="font-outfit text-sm sm:text-base text-white font-medium leading-snug">
        {name}
      </span>
      <span className="font-oswald text-brand-yellow text-lg font-bold tracking-wide">
        Rs.{price.toString()}
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FULL MENU SECTION
// ─────────────────────────────────────────────────────────────────────────────
function MenuSection({ categories }: { categories: MenuCategory[] }) {
  const [activeTab, setActiveTab] = useState(0);

  const activeCategory = categories[activeTab];

  return (
    <section id="menu" className="py-20 px-4" style={{ background: "#0a0a0a" }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-outfit text-sm uppercase tracking-widest text-brand-yellow/70 mb-2 block">
            Fresh & Crispy
          </span>
          <h2 className="section-title text-white">
            Our Full <span className="text-brand-yellow">Menu</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-16 h-px bg-brand-yellow/30" />
            <span className="text-brand-yellow text-sm">✦</span>
            <div className="w-16 h-px bg-brand-yellow/30" />
          </div>
        </div>

        {/* Tabs */}
        <div
          data-ocid="menu.tab"
          className="flex flex-wrap justify-center gap-2 mb-8"
          role="tablist"
        >
          {categories.map((cat, index) => {
            const cfg = CATEGORY_CONFIG[cat.categoryName] ?? {
              emoji: "🍽️",
              slug: cat.categoryName.toLowerCase().replace(/\s+/g, ""),
            };
            const isActive = index === activeTab;
            return (
              <button
                key={cat.categoryName}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-ocid={`menu.${cfg.slug}.tab`}
                onClick={() => setActiveTab(index)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-sm font-oswald font-semibold text-sm uppercase tracking-wider transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-yellow ${
                  isActive
                    ? "bg-brand-yellow text-brand-black shadow-yellow-glow"
                    : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"
                }`}
              >
                <span>{cfg.emoji}</span>
                <span>{cat.categoryName}</span>
              </button>
            );
          })}
        </div>

        {/* Items Grid */}
        {activeCategory && (
          <div
            key={activeCategory.categoryName}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {activeCategory.items.map((item, index) => (
              <MenuItemCard
                key={item.name}
                name={item.name}
                price={item.price}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ORDER / CTA SECTION
// ─────────────────────────────────────────────────────────────────────────────
function OrderSection({ phone }: { phone: string }) {
  return (
    <section
      id="order"
      className="relative py-20 px-4 overflow-hidden"
      style={{ background: "#FFD700" }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Decorative large emoji */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-7xl sm:text-9xl opacity-10 select-none pointer-events-none">
        🍔
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-7xl sm:text-9xl opacity-10 select-none pointer-events-none">
        🍟
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="text-2xl">🛵</span>
          <span className="font-outfit text-sm font-bold uppercase tracking-widest text-black/60">
            Fast Delivery
          </span>
          <span className="text-2xl">🛵</span>
        </div>

        <h2 className="font-oswald text-4xl sm:text-5xl md:text-6xl font-bold text-brand-black uppercase tracking-wide mb-4">
          Hungry? We Deliver!
        </h2>

        <p className="font-outfit text-lg sm:text-xl text-black/80 mb-8 font-medium">
          Call now to enjoy crispy fast food at your home.
        </p>

        {/* Phone CTA */}
        <a
          href={`tel:${phone}`}
          data-ocid="order.primary_button"
          className="cta-btn inline-flex items-center gap-3 bg-brand-black text-white font-oswald font-bold text-xl sm:text-2xl uppercase tracking-wider px-8 sm:px-12 py-4 sm:py-5 rounded-sm mb-6 hover:bg-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-black"
          style={{ boxShadow: "4px 4px 0px rgba(0,0,0,0.25)" }}
        >
          <span>📞</span>
          <span>{phone}</span>
        </a>

        {/* Delivery note */}
        <div className="flex items-center justify-center gap-2">
          <span className="text-xl">📍</span>
          <p className="font-oswald text-lg sm:text-xl font-bold text-brand-black uppercase tracking-wide">
            Free Home Delivery Anywhere in Nashik
          </p>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────────────────────────────────────
function Footer({ phone, location }: { phone: string; location: string }) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="py-12 px-4"
      style={{
        background: "#050505",
        borderTop: "2px solid #FFD700",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
              <img
                src="/assets/generated/crunchy-fry-logo-transparent.dim_400x400.png"
                alt="The Crunchy Fry"
                className="w-10 h-10 object-contain"
              />
              <h3 className="font-oswald text-2xl font-bold text-brand-yellow uppercase tracking-wider">
                The Crunchy Fry
              </h3>
            </div>
            <p className="font-outfit text-white/50 text-sm max-w-xs">
              Where Every Bite is a Crunch. Crispy fast food made fresh for
              every order.
            </p>
          </div>

          {/* Contact */}
          <div className="text-center md:text-right">
            <p className="font-outfit text-white/70 text-sm mb-1 flex items-center justify-center md:justify-end gap-2">
              <span>📞</span>
              <a
                href={`tel:${phone}`}
                className="hover:text-brand-yellow transition-colors duration-200"
              >
                {phone}
              </a>
            </p>
            <p className="font-outfit text-white/70 text-sm flex items-center justify-center md:justify-end gap-2">
              <span>📍</span>
              <span>{location}</span>
            </p>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-4 mb-8">
          {/* Facebook */}
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="footer.facebook.link"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-brand-yellow hover:text-brand-black text-white/60 transition-all duration-200 border border-white/10 hover:border-brand-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-yellow"
          >
            <span className="sr-only">Facebook</span>
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="footer.instagram.link"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-brand-yellow hover:text-brand-black text-white/60 transition-all duration-200 border border-white/10 hover:border-brand-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-yellow"
          >
            <span className="sr-only">Instagram</span>
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${phone}`}
            data-ocid="footer.whatsapp.link"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-brand-yellow hover:text-brand-black text-white/60 transition-all duration-200 border border-white/10 hover:border-brand-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-yellow"
          >
            <span className="sr-only">WhatsApp</span>
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
            </svg>
          </a>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-center">
            <p className="font-outfit text-white/40 text-xs">
              © {year} The Crunchy Fry. All rights reserved.
            </p>
            <p className="font-outfit text-white/30 text-xs">
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-yellow transition-colors duration-200"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// BACKEND QUERY HOOK
// ─────────────────────────────────────────────────────────────────────────────
function useRestaurantInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<RestaurantInfo>({
    queryKey: ["restaurantInfo"],
    queryFn: async () => {
      if (!actor) return FALLBACK_DATA;
      try {
        return await actor.getRestaurantInfo();
      } catch {
        return FALLBACK_DATA;
      }
    },
    enabled: !isFetching,
    staleTime: 5 * 60 * 1000,
    placeholderData: FALLBACK_DATA,
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const { data: info = FALLBACK_DATA } = useRestaurantInfo();

  return (
    <div className="min-h-screen bg-brand-black">
      <Navbar />
      <main>
        <HeroSection />
        <RamadanSection items={info.ramadanSpecials} />
        <MenuSection categories={info.menuCategories} />
        <OrderSection phone={info.phoneNumber} />
      </main>
      <Footer phone={info.phoneNumber} location={info.location} />
    </div>
  );
}
