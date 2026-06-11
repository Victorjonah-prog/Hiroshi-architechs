import { useState, useEffect } from "react";

const navLinks = ["home", "projects", "portfolio", "shop", "blog", "landing"];

export default function HiroshiHeader() {
  const [activeLink, setActiveLink] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = `Hiroshi Architects - ${activeLink}`;
  }, [activeLink]);

  return (
    <header className="relative w-full h-[480px] overflow-hidden bg-[#0d1117]">

      <img
        src="/article.qodef-e.jpg"
        alt="Willie house in Bergen"
        className="absolute inset-0 w-full h-full object-cover opacity-85"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(5,8,15,0.55)] via-[rgba(5,8,15,0.10)] to-transparent" />

      <nav className="absolute top-0 left-0 right-0 flex items-start justify-between px-9 pt-7 z-10">

        {/* Hamburger — mobile only */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="bg-transparent border-none cursor-pointer text-white/60 hover:text-white md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Nav links — desktop only, always visible */}
        <ul className="hidden md:flex flex-col gap-0.5 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                className="block text-[11px] font-light tracking-widest lowercase text-white/70 hover:text-white no-underline leading-[1.8]"
                onClick={() => setActiveLink(link)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Brand */}
        <div className="absolute left-1/2 -translate-x-1/2 top-7">
          <span className="font-[Cormorant_Garamond] text-[15px] font-light tracking-[0.12em] text-white/90">
            HiroshiArchitects
          </span>
        </div>

        {/* Search */}
        <button className="w-7 h-7 rounded-full border border-white/30 bg-transparent flex items-center justify-center cursor-pointer">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="22" y2="22" />
          </svg>
        </button>
      </nav>

      {/* Mobile menu — only shows when hamburger is clicked */}
      {menuOpen && (
        <ul className="absolute top-16 left-9 z-10 flex flex-col gap-0.5 list-none m-0 p-0 md:hidden">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                className="block text-[11px] font-light tracking-widest lowercase text-white/70 hover:text-white no-underline leading-[1.8]"
                onClick={() => {
                  setActiveLink(link);
                  setMenuOpen(false);
                }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      )}

      <div className="absolute bottom-8 right-9 z-10 text-right">
        <p className="font-[Cormorant_Garamond] text-[20px] font-light text-white/90 tracking-wide mb-1">
          Willie house in Bergen
        </p>
        <p className="text-[10px] font-light text-white/40 tracking-[0.10em] uppercase">
          architecture / Oslo · Zurich · Oslo
        </p>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        <span className="w-[5px] h-[5px] rounded-full bg-white/85" />
        <span className="w-[5px] h-[5px] rounded-full bg-white/25" />
        <span className="w-[5px] h-[5px] rounded-full bg-white/25" />
      </div>

    </header>
  );
}