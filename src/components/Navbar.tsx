"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/camere", label: "Camere" },
  { href: "/ristorante", label: "Ristorante" },
  { href: "/contatti", label: "Contatti" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-zinc-200 sticky top-0 z-50">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-container mx-auto">
        {/* Logo */}
        <Link href="/" className="text-xl font-black text-zinc-900 tracking-tight uppercase hover:text-zinc-700 transition-colors">
          Hotel 2000
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-bold tracking-tight uppercase transition-colors ${
                  isActive
                    ? "text-zinc-900 border-b-2 border-yellow-500 pb-1"
                    : "text-zinc-500 hover:text-yellow-600"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <Link
          href="/contatti"
          className="hidden md:inline-block bg-[#fbc02d] text-black font-bold px-6 py-2 text-sm hover:bg-[#f8bd2a] transition-colors rounded-sm"
        >
          Prenota ora
        </Link>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 text-zinc-700"
          aria-label="Apri menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="material-symbols-outlined text-3xl">
            {menuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-zinc-100 px-6 pb-6 flex flex-col gap-4">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-sm font-bold tracking-tight uppercase py-2 border-b border-zinc-100 ${
                  isActive ? "text-zinc-900 border-b-2 border-yellow-500" : "text-zinc-500"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contatti"
            onClick={() => setMenuOpen(false)}
            className="bg-[#fbc02d] text-black font-bold px-6 py-3 text-sm text-center mt-2 rounded-sm"
          >
            Prenota ora
          </Link>
        </div>
      )}
    </header>
  );
}
