
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronRight,
  Menu,
  X,
  Globe2,
  Home,
  Users,
  Package,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

import logo from "@/assets/icons/Logo.png";

const navLinks = [
  { name: "Home", path: "/", icon: Home },
  { name: "About Us", path: "/about", icon: Users },
  { name: "Products", path: "/products", icon: Package },
  { name: "Global Presence", path: "/global-presence", icon: Globe2 },
  { name: "Career", path: "/career", icon: BriefcaseBusiness },
  { name: "Contact Us", path: "/contact", icon: Mail },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (path) => pathname === path;

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 shadow-[0_4px_25px_rgba(22,45,151,0.04)] backdrop-blur-xl">

        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:h-[110px] md:px-8 lg:px-12">

          {/* Logo */}
          <Link
            href="/"
            className="group relative flex shrink-0 items-center"
          >
            <Image
              src={logo}
              alt="Suneecy Lifecare"
              priority
              className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] md:h-[92px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-2 xl:flex">
            {navLinks.map((link) => {
              const active = isActive(link.path);

              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`group relative rounded-full px-4 py-3 text-[14px] font-semibold transition-all duration-300 ${active
                      ? "bg-blue-100 text-orange-600"
                      : "bg-orange-50 hover:bg-gray-50 hover:text-[#17377F]"
                    }`}
                >
                  {link.name}

                  {/* Animated underline */}
                  <span
                    className={`absolute bottom-[5px] left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-orange-500 transition-all duration-300 ${active
                        ? "w-5"
                        : "w-0 group-hover:w-5"
                      }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">

            {/* Desktop CTA */}
            <Link
              href="/contact"
              className="group hidden items-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/30 xl:inline-flex"
            >
              Get Quote

              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-orange-600">
                <ArrowUpRight size={16} />
              </span>
            </Link>

            {/* Mobile / Tablet Menu Button */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              className="group flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500 bg-white text-[#17377F] shadow-lg transition-all duration-300 hover:border-orange-300 hover:bg-orange-50 xl:hidden"
            >
              <Menu
                size={23}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </button>
          </div>
        </div>

        {/* Small orange bottom accent */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-orange-400/50 to-transparent" />
      </header>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-300 ${open
            ? "visible bg-[#10182d]/50 backdrop-blur-sm"
            : "invisible bg-transparent"
          }`}
        onClick={() => setOpen(false)}
      >

        {/* Sidebar */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute right-0 top-0 flex h-full w-[min(88%,390px)] flex-col overflow-hidden rounded-l-[28px] border-l border-white/70 bg-white shadow-[-15px_0_60px_rgba(0,0,0,0.16)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "translate-x-0" : "translate-x-full"
            }`}
          onClick={(event) => event.stopPropagation()}
        >

          {/* Sidebar Header */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#17377F] to-[#101F54] px-6 pb-8 pt-7">

            <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-white/10" />
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-white/[0.04]" />
            <div className="absolute -bottom-20 -left-12 h-40 w-40 rounded-full bg-orange-500/20 blur-xl" />

            <div className="relative flex items-center justify-between">
              <Link href="/" onClick={() => setOpen(false)}>
                <Image
                  src={logo}
                  alt="Suneecy Lifecare"
                  className="h-12 w-auto brightness-0 invert"
                />
              </Link>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:rotate-90 hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative mt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-orange-300">
                Suneecy Lifecare
              </p>

              <h2 className="mt-2 text-3xl font-bold text-white">
                Explore
                <span className="text-orange-400">.</span>
              </h2>

              <p className="mt-2 text-sm text-blue-100/80">
                Discover our world of pharmaceutical solutions.
              </p>
            </div>
          </div>

          {/* Sidebar Navigation */}
          <div className="flex-1 overflow-y-auto px-5 py-7">

            <p className="mb-4 px-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gray-400">
              Main Navigation
            </p>

            <div className="flex flex-col gap-2">
              {navLinks.map((link, index) => {
                const active = isActive(link.path);
                const Icon = link.icon;

                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={() => setOpen(false)}
                    className={`group flex items-center justify-between rounded-2xl border px-4 py-4 transition-all duration-300 ${active
                        ? "border-orange-100 bg-orange-50 text-[#17377F] shadow-sm"
                        : "border-transparent text-gray-600 hover:border-gray-100 hover:bg-gray-50 hover:text-[#17377F]"
                      }`}
                    style={{
                      transitionDelay: open
                        ? `${index * 35}ms`
                        : "0ms",
                    }}
                  >
                    <div className="flex items-center gap-4">

                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 ${active
                            ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                            : "bg-gray-100 text-gray-500 group-hover:bg-orange-100 group-hover:text-orange-600"
                          }`}
                      >
                        <Icon size={19} strokeWidth={1.8} />
                      </span>

                      <span className="text-sm font-semibold">
                        {link.name}
                      </span>
                    </div>

                    <ChevronRight
                      size={18}
                      className={`transition-all duration-300 ${active
                          ? "translate-x-0 text-orange-500"
                          : "-translate-x-1 text-gray-300 group-hover:translate-x-0 group-hover:text-orange-500"
                        }`}
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Sidebar Footer */}
          <div className="border-t border-gray-100 bg-gradient-to-b from-white to-orange-50/60 p-5">

            <p className="mb-4 text-center text-xs leading-5 text-gray-500">
              Looking for reliable pharmaceutical solutions?
            </p>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-4 font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/30"
            >
              Get a Quote

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <p className="mt-5 text-center text-[11px] text-gray-400">
              © {new Date().getFullYear()} Suneecy Lifecare Pvt. Ltd.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
