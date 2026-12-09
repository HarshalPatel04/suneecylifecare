
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

import logo from "@/assets/images/Logo.png";

import linkedin from "@/assets/icons/linkedin.png";
import whatsapp from "@/assets/icons/whatsapp.png";
import google from "@/assets/icons/google.png";
import instagram from "@/assets/icons/instagram.png";

import locationIcon from "@/assets/icons/Location.png";
import callIcon from "@/assets/icons/Call.png";
import emailIcon from "@/assets/icons/Email.png";

const usefulLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Global Presence", href: "/global-presence" },
  { name: "Career", href: "/career" },
  { name: "Contact Us", href: "/contact" },
];

const products = [
  "General Tablets",
  "General Capsules",
  "General Injectables",
  "Oncology",
  "Hormones",
  "External Preparation",
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://in.linkedin.com/in/suneecy-lifecare-pvt-ltd-994808398",
    icon: linkedin,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/919979547880",
    icon: whatsapp,
  },
  {
    name: "Google",
    href: "https://www.google.com/search?q=suneecy+lifecare+pvt",
    icon: google,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/suneecy_lifecare?jplx=Z2t5NDZ1dmFpdHd0",
    icon: instagram,
  },
  ];

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-blue-100 bg-[#F6FBFF]">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-orange-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:pt-20">

        {/* TOP BRAND BANNER */}
        <div className="mb-14 flex flex-col justify-between gap-6 rounded-3xl border border-blue-100 bg-white p-7 shadow-[0_8px_35px_rgba(22,45,151,0.05)] sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="mt-2 text-2xl font-bold text-[#162D97] sm:text-3xl">
              Committed to Quality.
              <span className="text-orange-500"> Dedicated to Care.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-md leading-7 text-slate-500">
              Delivering quality pharmaceutical solutions with a commitment
              to better healthcare and a better future.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#162D97] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-orange-500/20"
          >
            Get In Touch
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* BRAND / ABOUT */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src={logo}
                alt="Suneecy Lifecare"
                className="h-auto w-85 object-contain transition-transform duration-300 hover:scale-[1.03] md:w-90"
                priority={false}
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-8 text-slate-600">
              Suneecy Lifecare is a professionally managed and dynamic
              organization with decades of experience in the pharmaceutical
              field. With a desire of providing opportunities for a better
              life, we work very hard to bring quality drugs to our customers.
            </p>

            <div className="mt-7">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#162D97]">
                Connect With Us
              </p>

              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="group flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-300 hover:bg-orange-50 hover:shadow-lg hover:shadow-orange-500/10"
                  >
                    <Image
                      src={social.icon}
                      alt=""
                      className="h-6 w-6 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* USEFUL LINKS */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-500">
                Explore
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#162D97]">
                Useful Links
              </h3>
              <div className="mt-3 h-1 w-12 rounded-full bg-orange-500" />
            </div>

            <ul className="space-y-6">
              {usefulLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex w-fit items-center gap-2 text-sm text-slate-600 transition-all duration-300 hover:translate-x-1 hover:text-orange-500"
                  >
                    <ChevronRight
                      size={15}
                      className="text-blue-300 transition-all duration-300 group-hover:text-orange-500"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* PRODUCTS */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-500">
                Our Range
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#162D97]">
                Products
              </h3>
              <div className="mt-3 h-1 w-12 rounded-full bg-orange-500" />
            </div>

            <ul className="space-y-6">
              {products.map((product) => (
                <li
                  key={product}
                  className="group flex items-start gap-2 text-sm text-slate-600 transition-colors duration-300 hover:text-orange-500"
                >
                  <ChevronRight
                    size={15}
                    className="mt-0.5 shrink-0 text-blue-300 transition-colors duration-300 group-hover:text-orange-500"
                  />
                  <span>{product}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="lg:col-span-4">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-500">
                Get In Touch
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#162D97]">
                Contact Us
              </h3>
              <div className="mt-3 h-1 w-12 rounded-full bg-orange-500" />
            </div>

            <div className="space-y-3">

              {/* ADDRESS */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=421+Golden+Plaza+Nikol+Ahmedabad+Gujarat+380049"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-4 rounded-2xl border border-blue-100 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 transition-colors duration-300 group-hover:bg-[#162D97]">
                  <Image
                    src={locationIcon}
                    alt=""
                    className="h-5 w-5 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#162D97]">
                    Our Location
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600 transition-colors group-hover:text-slate-800">
                    421, Golden Plaza, Nr. Amar Jawan Circle, Nikol,
                    Ahmedabad, Gujarat 380049, India.
                  </p>
                </div>

                <ExternalLink
                  size={15}
                  className="mt-1 shrink-0 text-slate-300 transition-colors group-hover:text-orange-500"
                />
              </a>

              {/* PHONE */}
              <div className="group flex gap-4 rounded-2xl border border-blue-100 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 transition-colors duration-300 group-hover:bg-[#162D97]">
                  <Image
                    src={callIcon}
                    alt=""
                    className="h-5 w-5 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#162D97]">
                    Call Us
                  </p>
                  <div className="mt-1 flex flex-col gap-1 text-sm text-slate-600">
                    <a
                      href="tel:+919979547880"
                      className="w-fit transition-colors hover:text-orange-500"
                    >
                      +91 997-954-7880
                    </a>
                    <a
                      href="tel:+919974547880"
                      className="w-fit transition-colors hover:text-orange-500"
                    >
                      +91 997-454-7880
                    </a>
                  </div>
                </div>
              </div>

              {/* EMAIL */}
              <a
                href="mailto:info@suneecylifecare.com"
                className="group flex items-center gap-4 rounded-2xl border border-blue-100 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 transition-colors duration-300 group-hover:bg-[#162D97]">
                  <Image
                    src={emailIcon}
                    alt=""
                    className="h-5 w-5 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#162D97]">
                    Email Us
                  </p>
                  <p className="mt-1 break-all text-sm text-slate-600 transition-colors group-hover:text-orange-500">
                    info@suneecylifecare.com
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-10 border-t border-blue-100 pt-7">
          <div className="flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">

            <p className="text-xs leading-6 text-slate-500">
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-[#162D97]">
                Suneecy Lifecare Pvt. Ltd.
              </span>
              {" "}All Rights Reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-xs text-slate-500">
              <a
                href="https://www.chintandesign.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-orange-500"
              >
                Design By Chintandesign.in
              </a>

              <span className="text-blue-200">|</span>

              <span>Developed By</span>

              <a
                href="https://www.linkedin.com/in/harshalpatel-nov4/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-bold text-[#162D97] transition-colors hover:text-orange-500"
              >
                Harshal Patel
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
