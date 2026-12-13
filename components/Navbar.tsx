// components/Navbar.tsx
"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#achievements", label: "Achievements" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-lg border-b border-white/10">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">

        {/* Name / Logo */}
        <a
          href="#home"
          onClick={close}
          className="text-xl font-bold text-white tracking-wide hover:text-violet-400 transition"
        >
          Prathmesh Patil
        </a>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-300">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white transition">
              {l.label}
            </a>
          ))}
          <a
            href="#resume"
            className="px-3 py-1 rounded-lg border border-violet-400 text-violet-300 hover:bg-violet-500/20 transition"
          >
            Resume
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="md:hidden rounded-lg p-2 text-gray-200 hover:bg-white/10 transition"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <nav
          id="mobile-menu"
          className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-lg px-6 pb-6 pt-2"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={close}
                  className="block py-3 text-base font-medium text-gray-200 border-b border-white/5 hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#resume"
            onClick={close}
            className="mt-5 block rounded-lg border border-violet-400 py-3 text-center font-medium text-violet-300 hover:bg-violet-500/20 transition"
          >
            Download Resume
          </a>
        </nav>
      )}
    </header>
  );
}