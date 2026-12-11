"use client";

import { useEffect, useState } from "react";

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "My BIO", href: "#about" },
  { label: "View Gallery", href: "#gallery" },
  { label: "Take a Shoot", href: "#pricing" },
  { label: "Contacts", href: "#contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-warm-gray ${
        isOpen ? "bg-cream" : "bg-cream/90 backdrop-blur-md"
      }`}
    >
      <div className="section-container h-16 md:h-20 flex items-center justify-between">
        <a
          href="#home"
          className="font-semibold uppercase tracking-wider text-dark"
        >
          Svitlana GN
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-chocolate hover:text-terracotta transition"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-dark font-medium cursor-pointer"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>
      {isOpen && (
        <nav className="md:hidden fixed inset-0 top-16 z-40 bg-cream  flex flex-col items-center justify-center gap-8 px-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl text-dark hover:text-terracotta transition"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
