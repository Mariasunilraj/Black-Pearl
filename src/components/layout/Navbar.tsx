"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "Process", href: "/process" },
  { label: "Products", href: "/products" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-obsidian/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Lockup */}
        <Link
          href="/"
          className="group flex items-center gap-3.5 focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center border border-hairline-copper bg-charcoal transition-colors group-hover:border-copper"
          >
            <span className="h-2.5 w-2.5 rotate-45 bg-copper transition-transform duration-300 group-hover:scale-110" />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-sm font-semibold tracking-[0.18em] text-ivory uppercase sm:text-base">
              BLACKPEARL CARBON
            </span>
            <span className="font-mono text-[10px] tracking-[0.22em] text-ash uppercase">
              COCOCORE INDUSTRIES
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden flex-1 items-center justify-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ivory-muted transition-colors hover:text-ivory"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Dual B2B Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/supply"
            className="h-11 border border-hairline-copper px-4 font-medium text-copper-bright transition-colors hover:border-copper hover:bg-copper/10"
          >
            Supply Shells
          </Link>
          <Link
            href="/procure"
            className="h-11 bg-copper px-4 font-medium text-white transition-colors hover:bg-copper-bright"
          >
            Procure Charcoal
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex h-10 w-10 items-center justify-center border border-hairline text-ivory-muted transition-colors hover:border-copper hover:text-ivory lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-hairline bg-obsidian-elevated px-5 py-6 sm:px-8 lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-4"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-hairline pb-3 font-mono text-xs tracking-[0.18em] text-ivory-muted uppercase transition-colors hover:text-ivory"
              >
                {item.label}
              </Link>
            ))}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <Link
                href="/supply"
                onClick={() => setMobileOpen(false)}
                className="border border-hairline-copper px-4 py-3 text-center font-mono text-xs tracking-[0.14em] text-copper-bright uppercase"
              >
                Supply Shells
              </Link>
              <Link
                href="/procure"
                onClick={() => setMobileOpen(false)}
                className="bg-copper px-4 py-3 text-center font-mono text-xs font-medium tracking-[0.14em] text-obsidian uppercase"
              >
                Procure Charcoal
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
