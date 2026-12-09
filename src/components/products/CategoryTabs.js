
"use client";

import { useState } from "react";
import { ArrowRight, Download, Layers3 } from "lucide-react";

import Accordions from "./Accordions";
import DownloadBrochureButton from "@/components/products/DownloadBrochureButton";

export default function CategoryTabs({ products }) {
  const categories = Object.keys(products || {});
  const [activeTab, setActiveTab] = useState(categories[0] || "");

  if (!categories.length) {
    return (
      <section className="bg-[#F6FBFF] px-4 py-16 text-center">
        <p className="text-slate-500">No product categories available.</p>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#F6FBFF] py-14 sm:py-16">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#BFE9FF]/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-9 text-center sm:mb-11">


          <h2 className="text-2xl font-extrabold tracking-tight text-[#162D97] sm:text-3xl lg:text-4xl">
            Explore Our <span className="text-orange-500">Categories</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            Browse our pharmaceutical product range by selecting a category
            below.
          </p>

          <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-orange-500" />
        </div>

        {/* Category navigation */}
        <div className="rounded-[26px] border border-blue-100 bg-white p-4 shadow-[0_10px_35px_rgba(22,45,151,0.06)] sm:rounded-[30px] sm:p-6">


          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 border-t border-blue-50 pt-5">
            {categories.map((cat, index) => {
              const isActive = activeTab === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveTab(cat)}
                  aria-pressed={isActive}
                  className={`group inline-flex min-w-[180px] items-center justify-center gap-3 rounded-full border px-5 py-2.5 text-sm font-semibold text-center transition-all duration-300 ${isActive
                    ? "border-[#162D97] bg-[#162D97] text-white shadow-lg shadow-blue-900/15"
                    : "border-[#DCEBFA] bg-[#F6FBFF] text-[#162D97] hover:-translate-y-0.5 hover:border-[#162D97] hover:bg-[#EAF4FF]"
                    }`}
                >
                  <span
                    className={`text-[10px] font-bold ${isActive ? "text-blue-200" : "text-slate-400"
                      }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {cat}

                  {isActive && (
                    <ArrowRight size={14} className="text-orange-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected category and brochure */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-orange-500">
              Currently Viewing
            </p>
            <h3 className="mt-1 text-lg font-bold text-[#162D97] sm:text-xl">
              {activeTab}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div className="ml-2">
              <DownloadBrochureButton />
            </div>
          </div>
        </div>

        {/* Accordions */}
        <div className="mt-7">
          <Accordions
            key={activeTab}
            data={products[activeTab] || []}
          />
        </div>
      </div>
    </section>
  );
}
