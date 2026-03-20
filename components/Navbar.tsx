"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/people", label: "People" },
  { href: "/hall-of-fame", label: "Hall of Fame" },
  { href: "/events", label: "Events" },
  { href: "/news", label: "News" },
  { href: "/gallery", label: "Gallery" },
  { href: "/videos", label: "Videos" },
  { href: "/contact", label: "Contact" },
];

const primaryNav = ["/", "/about", "/people", "/contact"];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("skkm_mobile_menu_open") === "true";
    }
    return false;
  });
  const moreMenuRef = useRef<HTMLDivElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);

  const theme = {
    primary: "#79c5f2",
    secondary: "#e19534",
    danger: "#d14e3d",
  };

  const primaryItems = navItems.filter((item) => primaryNav.includes(item.href));
  const moreItems = navItems.filter((item) => !primaryNav.includes(item.href));
  const activeItem = navItems.find((item) => item.href === pathname) ?? navItems[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setMobileOpen(false);
      }
    }

    function handleEsc(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("skkm_mobile_menu_open", mobileOpen ? "true" : "false");
    }
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50  backdrop-blur-xl bg-050505">
      <nav className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6 text-white bg-050505">
        <div className="flex items-center gap-6">
      <Link href="/" className="text-base font-semibold transition text-white hover:text-slate-300">
        SKKM
      </Link>

      <Link href="/avp" className="text-base font-semibold transition text-white hover:text-slate-300">
        AVP
      </Link>
        </div>

        {/* Desktop nav */}
        <div suppressHydrationWarning className="hidden items-center gap-1 md:flex">
          {primaryItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link suppressHydrationWarning
                key={item.href}
                href={item.href}
                className={`relative px-3 py-1.5 text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? "rounded-lg text-white"
                    : "text-white hover:text-slate-300"
                }`}
                style={{
                  backgroundColor: isActive ? theme.primary : "transparent",
                }}
              >
                {item.label}
                {isActive && <span className="absolute inset-x-1 -bottom-1 h-0.5 rounded-full bg-cyan-300" />}
              </Link>
            );
          })}

          {moreItems.length > 0 && (
            <div className="relative" ref={moreMenuRef}>
              <button
                onClick={() => setOpen((prev) => !prev)}
                className="flex items-center gap-1 px-3 py-1.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 text-white hover:text-slate-300"
                aria-expanded={open}
                aria-label="More navigation"
              >
                More
                <span className={`inline-block transition-transform duration-200 ${open ? "rotate-180" : "rotate-0"}`}>
                  ▼
                </span>
              </button>

              <div
                className={`absolute right-0 z-20 mt-1 w-40 origin-top-right rounded-lg border border-slate-300 bg-white p-0.5 shadow-lg transition-all duration-200 ${
                  open
                    ? "opacity-100 scale-100 pointer-events-auto"
                    : "opacity-0 scale-95 pointer-events-none"
                }`}
              >
                {moreItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block px-3 py-2 text-sm font-medium transition rounded-lg ${
                      pathname === item.href
                        ? "text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                    style={{
                      backgroundColor: pathname === item.href ? theme.secondary : "transparent",
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Mobile hamburger */}
        <div className="relative md:hidden flex items-center" ref={mobileMenuRef}>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg px-3 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 text-slate-900 bg-slate-200/70 hover:bg-slate-300"
            aria-expanded={mobileOpen}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>

          {mobileOpen && (
            <div className="ml-3 text-xs text-slate-600">Current: {activeItem?.label || "Home"}</div>
          )}

          <div className={`absolute left-0 right-0 top-full z-30 mt-1 mx-auto w-[calc(100%-2rem)] overflow-hidden rounded-lg border border-slate-300 bg-white p-1 shadow-xl transition-all duration-200 ease-out ${mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2 text-sm font-semibold transition-colors duration-150 rounded-lg ${
                    isActive
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  style={{
                    backgroundColor: isActive ? theme.primary : "transparent",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
    </>
  );
}
