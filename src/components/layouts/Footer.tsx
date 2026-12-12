"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Phone, Mail, MapPin, Lock, ChevronDown } from "lucide-react";
import { ROUTES } from "@/constants";
import { Logo } from "@/components/common/Logo";
import { PaymentMethodsGrid } from "@/components/common/PaymentMethodsGrid";

const SHOP_LINKS = [
  { label: "All Products", href: ROUTES.PRODUCTS },
  { label: "Flash Deals", href: ROUTES.FLASH_DEALS },
  { label: "Smartphones & Tablets", href: ROUTES.CATEGORY_DETAIL("smartphones-tablets") },
  { label: "Laptops & MacBooks", href: ROUTES.CATEGORY_DETAIL("laptops-macbooks") },
  { label: "All Categories", href: ROUTES.CATEGORIES },
];

const BRAND_LINKS = [
  { label: "Apple", href: ROUTES.BRAND_DETAIL("apple") },
  { label: "Samsung", href: ROUTES.BRAND_DETAIL("samsung") },
  { label: "Xiaomi", href: ROUTES.BRAND_DETAIL("xiaomi") },
  { label: "Sony", href: ROUTES.BRAND_DETAIL("sony") },
  { label: "View All Brands", href: ROUTES.BRANDS },
];

const CUSTOMER_CARE_LINKS = [
  { label: "Track Your Order", href: ROUTES.TRACK_ORDER },
  { label: "Shopping Cart", href: ROUTES.CART },
  { label: "Checkout", href: ROUTES.CHECKOUT },
  { label: "My Wishlist", href: ROUTES.WISHLIST },
  { label: "My Account", href: ROUTES.ACCOUNT },
];

const COMPANY_LINKS = [
  { label: "About Telos Cart", href: ROUTES.ABOUT },
  { label: "Contact & Showroom", href: ROUTES.CONTACT },
  { label: "Privacy Policy", href: ROUTES.PRIVACY_POLICY },
  { label: "Terms & Conditions", href: ROUTES.TERMS },
];

const FOOTER_COLUMNS = [
  { title: "Shop", links: SHOP_LINKS },
  { title: "Official Brands", links: BRAND_LINKS },
  { title: "Customer Care", links: CUSTOMER_CARE_LINKS },
  { title: "Company", links: COMPANY_LINKS },
];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
];

export function Footer() {
  const pathname = usePathname();
  const isAccountPage = pathname.startsWith(ROUTES.ACCOUNT);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (title: string) => {
    setOpenSection((prev) => (prev === title ? null : title));
  };

  return (
    <footer
      className={cn(
        "border-t border-white/[0.08] bg-[#18181b] text-zinc-300 transition-colors",
        isAccountPage && "hidden md:block",
      )}
    >
      {/* ── Main Footer Content: Balanced 4 + 8 (4x2) 12-Col Grid ── */}
      <div className="container py-10 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand, Contact & Social (4 cols on lg) */}
          <div className="space-y-4 lg:col-span-4 lg:pr-4">
            <Link href={ROUTES.HOME} className="inline-block">
              <Logo size={34} textColor="text-white" />
            </Link>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-xs">
              Bangladesh&apos;s authorized hardware &amp; digital storefront for
              verified flagship gear, official brand warranty, and insured
              nationwide delivery.
            </p>

            <div className="space-y-2 text-xs sm:text-sm text-zinc-300 pt-1">
              <div className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <a
                  href="tel:+8801700000000"
                  className="hover:text-amber-400 transition-colors tabular-nums"
                >
                  +880 1700-000000{" "}
                  <span className="text-zinc-500">(9 AM – 10 PM)</span>
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <a
                  href="mailto:support@teloscart.com"
                  className="hover:text-amber-400 transition-colors"
                >
                  support@teloscart.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <span>Gulshan-2, Dhaka 1212, Bangladesh</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-400 hover:border-amber-400/50 hover:text-amber-400 transition-colors"
                >
                  <svg
                    aria-hidden="true"
                    className="h-3.5 w-3.5 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* 4 Link Columns: Collapsible Accordion on Mobile (< sm), Open 4-Col Grid on sm+ */}
          <nav
            aria-label="Footer navigation"
            className="divide-y divide-white/[0.08] border-y border-white/[0.08] sm:border-0 sm:divide-y-0 sm:grid sm:grid-cols-4 sm:gap-x-6 sm:gap-y-8 lg:col-span-8"
          >
            {FOOTER_COLUMNS.map((col) => {
              const isOpen = openSection === col.title;
              const panelId = `footer-section-${col.title.toLowerCase().replace(/\s+/g, "-")}`;

              return (
                <div key={col.title}>
                  {/* Mobile Accordion Trigger (< sm) */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleSection(col.title)}
                    className="sm:hidden flex w-full items-center justify-between py-3.5 text-left cursor-pointer focus-visible:outline-none focus-visible:text-amber-300"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                      {col.title}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 text-zinc-400 transition-transform duration-200",
                        isOpen && "rotate-180 text-amber-400",
                      )}
                    />
                  </button>

                  {/* Desktop Static Heading (sm+) */}
                  <h4 className="hidden sm:block text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    {col.title}
                  </h4>

                  {/* Smooth CSS Grid Panel — stays in DOM for SEO, always expanded on sm+ */}
                  <div
                    id={panelId}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-out sm:grid-rows-[1fr] sm:opacity-100",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <ul className="pb-3.5 sm:pb-0 sm:mt-3.5 space-y-2.5 text-xs sm:text-sm">
                        {col.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              className="inline-block py-0.5 sm:py-0 text-zinc-400 hover:text-white transition-colors"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ── Payment Methods Band (equal vertical breathing room between both full-bleed hairlines) ── */}
      <div className="border-t border-white/[0.08] py-5">
        <div className="container">
          <PaymentMethodsGrid horizontal />
        </div>
      </div>

      {/* ── Bottom Bar: Recessed Obsidian Copyright & Security Stamp ── */}
      <div className="border-t border-white/[0.08] bg-[#111114] pt-5 pb-7 md:py-5">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
          <p className="text-center sm:text-left leading-relaxed">
            <span>&copy; {new Date().getFullYear()} Telos Cart. All rights reserved.</span>{" "}
            <span className="inline-block whitespace-nowrap text-zinc-500">
              A product of{" "}
              <a
                href="https://www.telosdigital.agency/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-300 hover:text-amber-400 underline underline-offset-2 whitespace-nowrap transition-colors"
              >
                Telos Digital
              </a>
              .
            </span>
          </p>

          <div className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <Lock className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span>256-bit SSL Encrypted</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className="text-zinc-300 font-medium">Authorized Retailer</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
