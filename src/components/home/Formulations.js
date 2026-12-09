
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import tablets from "@/assets/icons/antibiotic 1.png";
import capsules from "@/assets/icons/antibiotic 1 (1).png";
import antibioticTabs from "@/assets/icons/antibiotic 1 (2).png";
import antibioticCaps from "@/assets/icons/antibiotic 1 (3).png";
import injectables from "@/assets/icons/antibiotic 1 (4).png";
import drySyrup from "@/assets/icons/antibiotic 1 (6).png";
import Antibiotic from "@/assets/icons/antibiotic 1 (5).png";
import oncology from "@/assets/icons/antibiotic 1 (7).png";
import hormones from "@/assets/icons/antibiotic 1 (8).png";
import external from "@/assets/icons/antibiotic 1 (9).png";
import eyeEar from "@/assets/icons/antibiotic 1 (10).png";

const formulations = [
  { name: "General Tablets", icon: tablets, slug: "general-tablets" },
  { name: "General Capsules", icon: capsules, slug: "general-capsules" },
  { name: "Antibiotic Tablets", icon: antibioticTabs, slug: "antibiotic-tablets" },
  { name: "Antibiotic Capsules", icon: antibioticCaps, slug: "antibiotic-capsules" },
  { name: "General Injectables", icon: injectables, slug: "general-injectables" },
  { name: "Antibiotic Injectables", icon: Antibiotic, slug: "antibiotic-injectables" },
  { name: "Antibiotic Dry Syrup", icon: drySyrup, slug: "antibiotic-dry-syrup" },
  { name: "Oncology", icon: oncology, slug: "oncology" },
  { name: "Hormones", icon: hormones, slug: "hormones" },
  { name: "External Preparation", icon: external, slug: "external-preparation" },
  { name: "Eye-Ear Drops", icon: eyeEar, slug: "eye-ear-drops" },
];

export default function Formulations() {
  return (
    <section className="relative overflow-hidden bg-[#F6FBFF] py-10 sm:py-20">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#BFE9FF]/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
         

          <h2 className="text-3xl font-extrabold tracking-tight text-[#162D97] sm:text-4xl lg:text-5xl">
            Our <span className="text-orange-500">Formulations</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Suneecy Lifecare is a leading pharmaceutical exporter based in India,
            offering a diverse range of pharmaceutical formulations.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-orange-500" />
        </div>

        {/* Formulation cards */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
          {formulations.map((item, index) => (
            <Link
              key={item.slug}
              href={`/products?category=${item.slug}`}
              className="group relative flex min-h-[158px] w-full items-center gap-5 overflow-hidden rounded-2xl border border-[#DCEEFF] bg-white p-5 shadow-[0_5px_20px_rgba(22,45,151,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8CCFFF] hover:shadow-[0_16px_35px_rgba(22,45,151,0.12)] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] xl:w-[calc(25%-15px)]"

            >
              {/* Hover background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#EAF7FF] to-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Number */}
              <span className="absolute right-4 top-3 text-[11px] font-bold tracking-widest text-slate-300 transition-colors group-hover:text-orange-400">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Icon container */}
              <div className="relative flex h-[82px] w-[82px] shrink-0 items-center justify-center rounded-2xl bg-[#EAF7FF] transition-all duration-300 group-hover:bg-white group-hover:shadow-md sm:h-[90px] sm:w-[90px]">
                <Image
                  src={item.icon}
                  alt={item.name}
                  width={64}
                  height={64}
                  className="h-14 w-14 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16"
                />
              </div>

              {/* Content */}
              <div className="relative min-w-0 flex-1 pr-3">
                <h3 className="text-base font-bold leading-snug text-[#162D97] transition-colors group-hover:text-orange-500 sm:text-lg">
                  {item.name}
                </h3>

                <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-400 transition-colors group-hover:text-[#162D97]">
                  Explore Products
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                <div className="absolute -bottom-5 left-0 h-[2px] w-0 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-12" />
              </div>
            </Link>
          ))}
        </div>

       
      </div>
    </section>
  );
}
