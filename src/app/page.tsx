"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/* ─── Image URLs ─── */
const IMG = {
  hero: "https://www.alabasterstore.nl/cdn/shop/files/3T9A2576_2.jpg?v=1758092624&width=1920",
  lifestyle1: "https://www.alabasterstore.nl/cdn/shop/files/Alebaster__ByJeremyZiessen_-10.jpg?v=1769893655&width=1600",
  lifestyle2: "https://www.alabasterstore.nl/cdn/shop/files/Alebaster__ByJeremyZiessen_-9.jpg?v=1769893655&width=1600",
  lifestyle3: "https://www.alabasterstore.nl/cdn/shop/files/Alebaster__ByJeremyZiessen_-14.jpg?v=1769893548&width=1600",
  lifestyle4: "https://www.alabasterstore.nl/cdn/shop/files/Alebaster__ByJeremyZiessen_-15_e46c74c4-fddb-49fa-98c0-6b91ae3b9db7.jpg?v=1769893548&width=1600",
  product1: "https://www.alabasterstore.nl/cdn/shop/files/AB_NEW_1_16.jpg?v=1769893427&width=800",
  product2: "https://www.alabasterstore.nl/cdn/shop/files/AB_NEW_1_8.jpg?v=1769893427&width=800",
  product3: "https://www.alabasterstore.nl/cdn/shop/files/AB_NEW_1_9.jpg?v=1769893427&width=800",
  product4: "https://www.alabasterstore.nl/cdn/shop/files/AB_NEW_1_17.jpg?v=1769893427&width=800",
  product5: "https://www.alabasterstore.nl/cdn/shop/files/AB_NEW_1_19.jpg?v=1769893548&width=800",
  bowl: "https://www.alabasterstore.nl/cdn/shop/files/IMG_5455_1.jpg?v=1758632706",
  stone: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1600",
  craft: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1600",
  candle: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=1600",
};

const products = [
  { name: "Waxinelichthouder Rond", price: "€29,50", img: IMG.product1 },
  { name: "Waxinelichthouder Druppel", price: "€39,50", img: IMG.product2 },
  { name: "Waxinelichthouder Frisbee", price: "€34,50", img: IMG.product3 },
  { name: "Waxinelichthouder Cilinder", price: "€39,50", img: IMG.product4 },
  { name: "Waxinelichthouder Coupe", price: "€49,50", img: IMG.product5 },
  { name: "Alabaster Bowl", price: "€149,50", img: IMG.bowl },
];

const reviews = [
  {
    text: "Het voelt totaal niet als een standaard product. Juist doordat iedere houder net een beetje anders is, voelt het alsof je iets speciaals in huis hebt.",
    author: "Laura Smits",
  },
  {
    text: "Ik heb echt lang gezocht naar iets origineels voor op tafel. Dit voelt uniek. Het geeft een luxe uitstraling, zonder dat het overdreven aanwezig is.",
    author: "Sanne Meijer",
  },
  {
    text: "Meteen uitgepakt en het voelde echt alsof ik mezelf een cadeautje had gegeven. Staat prachtig met kaarslicht, die warme gloed is magisch.",
    author: "Eva Jansen",
  },
];

/* ─── Scroll reveal hook ─── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ─── Parallax hook ─── */
function useParallax() {
  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.3");
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const offset = (center - window.innerHeight / 2) * speed;
        el.style.transform = `translateY(${offset}px)`;
      });
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
}

/* ─── Navigation ─── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "nav-blur bg-[#FDFBF8]/90 py-4 shadow-[0_1px_0_#E8DFD5]"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="font-serif text-2xl tracking-[0.15em] uppercase">
          Alabaster
        </a>
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-10">
          {["Collectie", "Verhaal", "Ambacht", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm tracking-[0.2em] uppercase text-[#3A2E28]/70 hover:text-[#C5A47E] transition-colors duration-300"
            >
              {item}
            </a>
          ))}
          <a
            href="https://www.alabasterstore.nl"
            target="_blank"
            className="text-sm tracking-[0.2em] uppercase px-6 py-2.5 border border-[#C5A47E] text-[#C5A47E] hover:bg-[#C5A47E] hover:text-white transition-all duration-500"
          >
            Shop
          </a>
        </div>
        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`w-6 h-px bg-[#3A2E28] transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-[3.5px]" : ""}`} />
          <span className={`w-6 h-px bg-[#3A2E28] transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-px bg-[#3A2E28] transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""}`} />
        </button>
      </div>
      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ${menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="px-6 py-8 bg-[#FDFBF8]/95 nav-blur flex flex-col gap-6">
          {["Collectie", "Verhaal", "Ambacht", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-[0.2em] uppercase text-[#3A2E28]/70"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background image with parallax */}
      <div className="absolute inset-0" data-parallax="0.15">
        <Image
          src={IMG.hero}
          alt="Alabaster kaarsenhouder met warm kaarslicht"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Warm overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#3A2E28]/40 via-[#3A2E28]/20 to-[#FDFBF8]" />
        {/* Amber glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#C5A47E]/10 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="hero-fade text-sm tracking-[0.4em] uppercase text-white/70 mb-6">
          Handgemaakt in Egypte
        </p>
        <h1 className="hero-fade-delay-1 font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[1.1] max-w-4xl">
          Licht gevangen
          <br />
          <span className="italic">in steen</span>
        </h1>
        <div className="hero-fade-delay-2 gold-line mx-auto mt-8 mb-8" />
        <p className="hero-fade-delay-2 text-white/60 text-lg md:text-xl font-light max-w-xl leading-relaxed">
          Alabaster kaarsenhouders die uw interieur transformeren
          met een warme, betoverende gloed
        </p>
        <a
          href="https://www.alabasterstore.nl/collections/alle-producten"
          target="_blank"
          className="hero-fade-delay-3 mt-10 inline-flex items-center gap-3 text-sm tracking-[0.3em] uppercase text-white border border-white/30 px-8 py-4 hover:bg-white hover:text-[#3A2E28] transition-all duration-700"
        >
          Ontdek de collectie
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
            <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1" />
          </svg>
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hero-fade-delay-3">
        <div className="w-px h-16 bg-gradient-to-b from-white/40 to-transparent mx-auto" />
      </div>
    </section>
  );
}

/* ─── Story: Born from Nature ─── */
function Story() {
  return (
    <section id="verhaal" className="relative py-32 md:py-48 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-[#F5F0EB]" />
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-30" data-parallax="0.1">
        <Image
          src={IMG.stone}
          alt="Alabaster steen textuur"
          fill
          className="object-cover"
          sizes="50vw"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="reveal text-sm tracking-[0.4em] uppercase text-[#C5A47E] mb-6">
            Het Verhaal
          </p>
          <h2 className="reveal font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] mb-12">
            Geboren uit
            <br />
            <span className="italic text-[#C5A47E]">de natuur</span>
          </h2>

          <div className="space-y-8">
            <p className="reveal text-lg md:text-xl font-light leading-relaxed text-[#3A2E28]/70">
              Miljoenen jaren geleden, waar water langzaam verdampte onder de
              brandende Egyptische zon, ontstonden zoutmeren van ongekende
              schoonheid. Laag voor laag vormde de natuur een steen van
              uitzonderlijke zuiverheid.
            </p>
            <p className="reveal text-lg md:text-xl font-light leading-relaxed text-[#3A2E28]/70">
              Alabaster — een halfedelgesteente dat licht doorlaat als geen ander.
              Sinds 3000 v.Chr. werd het gebruikt in tempels en paleizen van
              farao&apos;s, om het goddelijke licht te vangen en te verspreiden.
            </p>
            <p className="reveal text-lg md:text-xl font-light leading-relaxed text-[#3A2E28]/70">
              Vandaag brengen wij diezelfde eeuwenoude magie naar uw huis.
              Elk stuk wordt met de hand gehouwen door Egyptische ambachtslieden
              die deze traditionele kunst van generatie op generatie doorgeven.
            </p>
          </div>

          <div className="reveal mt-16 flex items-center gap-6">
            <div className="gold-line" />
            <p className="text-sm tracking-[0.3em] uppercase text-[#C5A47E]">
              Sinds 3000 v.Chr.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Products ─── */
function Products() {
  return (
    <section id="collectie" className="py-32 md:py-40 bg-[#FDFBF8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="reveal text-sm tracking-[0.4em] uppercase text-[#C5A47E] mb-6">
            De Collectie
          </p>
          <h2 className="reveal font-serif text-4xl md:text-6xl font-light">
            Elk stuk vertelt
            <br />
            <span className="italic">zijn eigen verhaal</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger">
          {products.map((product, i) => (
            <a
              key={product.name}
              href="https://www.alabasterstore.nl/collections/alle-producten"
              target="_blank"
              className="reveal product-card group relative block bg-[#F5F0EB] overflow-hidden"
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="aspect-square relative overflow-hidden">
                <Image
                  src={product.img}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg">{product.name}</h3>
                  <p className="text-sm text-[#3A2E28]/50 mt-1">{product.price}</p>
                </div>
                <div className="w-10 h-10 rounded-full border border-[#C5A47E]/30 flex items-center justify-center group-hover:bg-[#C5A47E] group-hover:border-[#C5A47E] transition-all duration-500">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-[#C5A47E] group-hover:text-white transition-colors duration-500"
                  >
                    <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="reveal text-center mt-16">
          <a
            href="https://www.alabasterstore.nl/collections/alle-producten"
            target="_blank"
            className="inline-flex items-center gap-3 text-sm tracking-[0.3em] uppercase text-[#C5A47E] border border-[#C5A47E] px-10 py-4 hover:bg-[#C5A47E] hover:text-white transition-all duration-500"
          >
            Bekijk alle producten
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Lifestyle Gallery ─── */
function Lifestyle() {
  const images = [IMG.lifestyle1, IMG.lifestyle2, IMG.lifestyle3, IMG.lifestyle4];

  return (
    <section className="py-20 md:py-32 bg-[#F5F0EB] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <p className="reveal text-sm tracking-[0.4em] uppercase text-[#C5A47E] mb-6">
          In Uw Interieur
        </p>
        <h2 className="reveal font-serif text-4xl md:text-5xl font-light">
          Waar licht en steen
          <br />
          <span className="italic">samenkomen</span>
        </h2>
      </div>

      {/* Full-width image grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4 md:px-8">
        {images.map((src, i) => (
          <div
            key={i}
            className={`reveal-scale relative overflow-hidden ${
              i === 0 ? "md:row-span-2 aspect-[3/4] md:aspect-auto" : "aspect-[4/3]"
            }`}
            style={{ "--i": i, transitionDelay: `${i * 150}ms` } as React.CSSProperties}
          >
            <Image
              src={src}
              alt={`Alabaster lifestyle ${i + 1}`}
              fill
              className="object-cover hover:scale-105 transition-transform duration-[1.2s] ease-out"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Warm vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#3A2E28]/10 to-transparent pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Craft / Ambacht ─── */
function Craft() {
  return (
    <section id="ambacht" className="relative py-32 md:py-48 bg-[#3A2E28] text-white overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-20" data-parallax="0.1">
        <Image
          src={IMG.craft}
          alt="Ambachtsman bewerkt alabaster"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="reveal text-sm tracking-[0.4em] uppercase text-[#C5A47E] mb-6">
              Vakmanschap
            </p>
            <h2 className="reveal font-serif text-4xl md:text-6xl font-light leading-[1.1] mb-12">
              De handen
              <br />
              <span className="italic text-[#D4B896]">achter de steen</span>
            </h2>
            <p className="reveal text-lg font-light leading-relaxed text-white/60 mb-8">
              Elke Alabaster Store kaarsenhouder wordt met de hand gehouwen
              door ervaren ambachtslieden in de werkplaatsen van Egypte.
              Geen machines, geen mallen — alleen vakkundige handen, simpel
              gereedschap en generaties aan kennis.
            </p>
            <p className="reveal text-lg font-light leading-relaxed text-white/60 mb-12">
              Het resultaat: een stuk dat ademt, dat licht doorlaat, dat
              leeft. Geen twee stuks zijn hetzelfde — en dat is precies
              de schoonheid.
            </p>
            <div className="reveal flex items-center gap-6">
              <div className="gold-line" />
              <p className="text-sm tracking-[0.3em] uppercase text-[#C5A47E]">
                100% Handgemaakt
              </p>
            </div>
          </div>

          <div className="reveal-right relative">
            <div className="aspect-[3/4] relative overflow-hidden">
              <Image
                src={IMG.candle}
                alt="Kaarslicht door alabaster"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3A2E28]/40 to-transparent" />
            </div>
            {/* Floating accent */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-[#C5A47E]/30" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Reviews ─── */
function Reviews() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 md:py-40 bg-[#FDFBF8]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="reveal text-sm tracking-[0.4em] uppercase text-[#C5A47E] mb-16">
          Wat Klanten Zeggen
        </p>

        <div className="relative min-h-[280px]">
          {reviews.map((review, i) => (
            <div
              key={i}
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
              }`}
            >
              {/* Large quote mark */}
              <span className="font-serif text-8xl text-[#C5A47E]/20 leading-none mb-4">
                &ldquo;
              </span>
              <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed italic max-w-3xl">
                {review.text}
              </blockquote>
              <div className="gold-line mx-auto mt-10 mb-6" />
              <p className="text-sm tracking-[0.3em] uppercase text-[#3A2E28]/50">
                {review.author}
              </p>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-3 mt-12">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                i === active ? "bg-[#C5A47E] w-8" : "bg-[#E8DFD5]"
              }`}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>

        {/* 5 stars */}
        <div className="reveal mt-10 flex items-center justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#C5A47E">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Newsletter ─── */
function Newsletter() {
  return (
    <section className="py-32 md:py-40 bg-[#F5F0EB]">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <p className="reveal text-sm tracking-[0.4em] uppercase text-[#C5A47E] mb-6">
          Blijf Verbonden
        </p>
        <h2 className="reveal font-serif text-3xl md:text-5xl font-light mb-6">
          Word onderdeel
          <br />
          <span className="italic">van het verhaal</span>
        </h2>
        <p className="reveal text-[#3A2E28]/50 mb-12">
          Ontvang als eerste nieuws over nieuwe collecties, behind-the-scenes
          en exclusieve aanbiedingen.
        </p>
        <form
          className="reveal flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Uw e-mailadres"
            className="flex-1 bg-transparent border-b border-[#3A2E28]/20 pb-3 text-sm tracking-wide placeholder:text-[#3A2E28]/30 focus:border-[#C5A47E] focus:outline-none transition-colors duration-300"
          />
          <button
            type="submit"
            className="text-sm tracking-[0.2em] uppercase px-8 py-3 bg-[#3A2E28] text-white hover:bg-[#C5A47E] transition-colors duration-500"
          >
            Inschrijven
          </button>
        </form>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer id="contact" className="py-20 bg-[#3A2E28] text-white/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-serif text-3xl text-white tracking-[0.1em] mb-4">
              Alabaster
            </h3>
            <p className="text-sm leading-relaxed max-w-sm">
              Handgemaakte alabaster kaarsenhouders uit Egypte.
              Elk stuk uniek, elk moment betoverend.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-[#C5A47E] mb-6">
              Navigatie
            </h4>
            <div className="space-y-3">
              {["Collectie", "Ons Verhaal", "Vakmanschap", "Contact"].map((item) => (
                <a key={item} href="#" className="block text-sm hover:text-[#C5A47E] transition-colors duration-300">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-[#C5A47E] mb-6">
              Volg Ons
            </h4>
            <div className="space-y-3">
              {["Instagram", "Facebook", "Pinterest"].map((item) => (
                <a key={item} href="#" className="block text-sm hover:text-[#C5A47E] transition-colors duration-300">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            &copy; {new Date().getFullYear()} Alabaster Store. Alle rechten voorbehouden.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs hover:text-[#C5A47E] transition-colors">
              Privacybeleid
            </a>
            <a href="#" className="text-xs hover:text-[#C5A47E] transition-colors">
              Algemene Voorwaarden
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  useReveal();
  useParallax();

  return (
    <main>
      <Nav />
      <Hero />
      <Story />
      <Products />
      <Lifestyle />
      <Craft />
      <Reviews />
      <Newsletter />
      <Footer />
    </main>
  );
}
