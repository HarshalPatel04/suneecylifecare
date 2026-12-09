
"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Globe2,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";

import { productCategories } from "@/data/products";
import heroImg from "@/assets/images/antibiotic 1 (11).png";

import CategoryTabs from "./CategoryTabs";
import Accordion from "./ProductAccordion";

export default function ProductsPage() {
  const params = useSearchParams();
  const categoryParam = params.get("category");

  const [activeCategory, setActiveCategory] = useState(productCategories[0]);

  useEffect(() => {
    if (categoryParam) {
      const found = productCategories.find((c) => c.slug === categoryParam);
      if (found) setActiveCategory(found);
    }
  }, [categoryParam]);

  return (
    <main className="overflow-hidden bg-[#F6FBFF]">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#F6FBFF]">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#BFE9FF]/60 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-14 sm:px-6 md:pb-20 md:pt-20 lg:grid-cols-[1fr_0.9fr] lg:gap-14 lg:px-8">
          {/* Left content */}
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#162D97]">
                Our Pharmaceutical Products
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#162D97] sm:text-5xl lg:text-6xl">
              Quality Healthcare
              <span className="block text-orange-500">
                Formulations
              </span>
              <span className="block">For Global Markets.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Explore our diverse range of pharmaceutical formulations.
              From general medicines to specialised therapeutic categories,
              we focus on quality, reliability, and global supply.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#product-categories"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#162D97] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500"
              >
                Explore Products
                <ArrowDown
                  size={17}
                  className="transition-transform group-hover:translate-y-1"
                />
              </a>

              <a
                href="/PRODUCT LIST_SLPL.pdf"
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#162D97]/15 bg-white px-7 py-3.5 text-sm font-bold text-[#162D97] transition-all duration-300 hover:border-orange-400 hover:text-orange-500"
              >
                <Download size={17} />
                Product Brochure
              </a>
            </div>

            {/* Trust highlights */}
            <div className="mt-10 grid max-w-lg grid-cols-2 gap-4 border-t border-blue-100 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="shrink-0 text-orange-500" size={22} />
                <span className="text-xs font-semibold leading-5 text-slate-600">
                  Quality Focused
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Globe2 className="shrink-0 text-orange-500" size={22} />
                <span className="text-xs font-semibold leading-5 text-slate-600">
                  Global Supply
                </span>
              </div>

              <div className="col-span-2 flex items-center gap-2 sm:col-span-1">
                <PackageCheck className="shrink-0 text-orange-500" size={22} />
                <span className="text-xs font-semibold leading-5 text-slate-600">
                  Diverse Range
                </span>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border-[18px] border-[#BFE9FF]/70 sm:-right-7 sm:-top-7 sm:h-40 sm:w-40" />

            <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-orange-200/50 blur-2xl sm:-bottom-8 sm:-left-8 sm:h-40 sm:w-40" />

            <div className="relative overflow-hidden rounded-[28px] border-[6px] border-white bg-[#E8F6FF] shadow-[0_25px_70px_rgba(22,45,151,0.16)] sm:rounded-[36px] sm:border-[10px]">
              <Image
                src={heroImg}
                alt="Pharmaceutical products"
                priority
                className="h-[280px] w-full object-cover sm:h-[390px] lg:h-[490px]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071B50]/80 via-[#071B50]/20 to-transparent p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
                  Suneecy Lifecare
                </p>
                <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                  Pharmaceutical Excellence
                </h2>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 right-3 flex items-center gap-3 rounded-2xl border border-white bg-white p-3 shadow-xl sm:-bottom-6 sm:right-6 sm:p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF7FF] text-[#162D97]">
                <ShieldCheck size={23} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#162D97]">
                  Quality First
                </p>
                <p className="text-xs text-slate-500">
                  Focused on reliability
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section
        id="product-categories"
        className="scroll-mt-24 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1 w-8 rounded-full bg-orange-500" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                  Browse Our Range
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-[#162D97] sm:text-3xl lg:text-4xl">
                Explore Product Categories
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
                Select a category to discover its available formulations.
              </p>
            </div>

            <a
              href="/PRODUCT LIST_SLPL.pdf"
              download
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#162D97] transition-colors hover:text-orange-500"
            >
              <Download size={17} />
              Download Product List
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="rounded-[26px] border border-blue-100 bg-[#F6FBFF] p-3 shadow-sm sm:rounded-[32px] sm:p-5 md:p-7">
            <CategoryTabs
              categories={productCategories}
              active={activeCategory}
              setActive={setActiveCategory}
            />
          </div>
        </div>
      </section>

      {/* PRODUCT ACCORDIONS */}
      <section className="bg-[#F6FBFF] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1 w-8 rounded-full bg-orange-500" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                Product Catalogue
              </span>
            </div>

            <h2 className="text-2xl font-extrabold text-[#162D97] sm:text-3xl">
              {activeCategory.name || activeCategory.title || "Our Products"}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Browse the formulations and product details in this category.
            </p>
          </div>

          <div className="space-y-4">
            {activeCategory.accordions.map((acc, index) => (
              <Accordion
                key={index}
                data={acc}
                defaultOpen={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-white px-4 py-12 sm:py-16">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-[#162D97] px-6 py-10 text-center shadow-xl sm:rounded-[36px] sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 -left-10 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Need More Information?
            </p>

            <h2 className="text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
              Looking for a Pharmaceutical Supply Partner?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
              Get in touch with our team to discuss your product requirements
              and pharmaceutical supply enquiries.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-orange-500 px-8 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-lg"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
