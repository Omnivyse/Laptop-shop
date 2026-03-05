"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

function NavLinks({ pathname, onNavigate }) {
  const handleHayagClick = (e) => {
    if (pathname === "/") {
      e.preventDefault();
      document.getElementById("hayag")?.scrollIntoView({ behavior: "smooth" });
    }
    onNavigate?.();
  };

  return (
    <>
      <Link
        href="/"
        onClick={onNavigate}
        className={`link-hover block py-3 md:py-0 ${pathname === "/" ? "font-semibold" : ""}`}
        style={{ color: pathname === "/" ? "var(--color-brand)" : "inherit" }}
      >
        Нүүр
      </Link>
      <Link
        href="/products"
        onClick={onNavigate}
        className={`link-hover block py-3 md:py-0 ${pathname === "/products" ? "font-semibold" : ""}`}
        style={{ color: pathname === "/products" ? "var(--color-brand)" : "inherit" }}
      >
        Зөөврийн компьютер
      </Link>
      <Link
        href="/#hayag"
        onClick={handleHayagClick}
        className="link-hover block py-3 hover:opacity-80 md:py-0"
        style={{ color: "var(--color-text-muted)" }}
      >
        Хаяг
      </Link>
      <a
        href="https://www.facebook.com/brotherslaptopshop"
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className="flex items-center gap-2 py-3 md:py-0 md:justify-center md:rounded-full md:p-1.5 transition-all duration-200 hover:opacity-90 md:hover:scale-110"
        style={{ color: "var(--color-text-muted)" }}
        aria-label="Facebook"
      >
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
        </svg>
        <span className="md:sr-only">Facebook</span>
      </a>
    </>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header
      className="border-b backdrop-blur transition-shadow duration-200 sticky top-0 z-50 pt-[env(safe-area-inset-top)]"
      style={{ borderColor: "var(--color-border)", background: "rgba(255,255,255,0.95)" }}
    >
      <div className="container flex h-14 sm:h-16 items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 shrink items-center gap-2 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]">
          <span className="relative block h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-transparent transition-all duration-200 hover:ring-[var(--color-brand)] sm:h-10 sm:w-10">
            <Image src="/Logo.jpg" alt="Logo" fill className="object-cover" priority />
          </span>
          <span className="truncate text-sm font-semibold sm:text-base" style={{ color: "var(--color-text)" }}>
            Brothers Laptop Shop
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex" style={{ color: "var(--color-text-muted)" }}>
          <NavLinks pathname={pathname} />
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg md:hidden"
          style={{ color: "var(--color-text-muted)" }}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Цэс хаах" : "Цэс нээх"}
        >
          {menuOpen ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-200 ease-out ${
          menuOpen ? "max-h-[280px] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ borderTop: "1px solid var(--color-border)", background: "rgba(255,255,255,0.98)" }}
      >
        <nav className="container flex flex-col gap-1 py-3 text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>
          <NavLinks pathname={pathname} onNavigate={() => setMenuOpen(false)} />
        </nav>
      </div>
    </header>
  );
}
