
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2, ShieldCheck, TrendingUp } from "lucide-react";

import heroImg from "@/assets/images/IMG_20260129_230401.jpg";
import aboutImg from "@/assets/images/Group 1000007519.png";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#BFE9FF]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-72 h-80 w-80 rounded-full bg-white/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#8CCFFF]/40 blur-3xl" />

      {/* HERO IMAGE */}
      <div className="relative mx-auto max-w-[1440px] px-3 sm:px-5 lg:px-8">
        <div className="group relative h-[280px] overflow-hidden rounded-b-[28px] shadow-xl sm:h-[380px] md:h-[490px] lg:h-[590px] lg:rounded-b-[40px]">
          <Image
            src={heroImg}
            alt="Suneecy Lifecare"
            fill
            priority
            className="object-cover object-left transition-transform duration-700 group-hover:scale-[1.02] md:object-center"
            sizes="(max-width: 768px) 100vw, 1400px"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#071B50]/30 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 lg:bottom-12 lg:left-12">
          
          </div>
        </div>
      </div>

      {/* ABOUT CARD */}
      <div className="relative z-10 mx-auto -mt-12 max-w-6xl px-3 sm:-mt-16 sm:px-5 md:-mt-24 lg:-mt-28 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-[#F8FCFF] p-3 shadow-[0_25px_70px_rgba(22,45,151,0.16)] sm:rounded-[36px] sm:p-5 md:p-7 lg:p-9">
          {/* Decorative accent */}
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[24px] border-[#BFE9FF]/40" />

          <div className="relative grid items-center gap-5 md:gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            {/* LEFT IMAGE */}
            <div className="relative">
              <div className="absolute -bottom-3 -left-3 h-24 w-24 rounded-3xl bg-[#BFE9FF]" />

              <div className="relative overflow-hidden rounded-[22px] bg-[#E8F5FF] sm:rounded-[28px]">
                <Image
                  src={aboutImg}
                  alt="About Suneecy Lifecare"
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.025]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

            </div>

            {/* RIGHT CONTENT */}
            <div className="relative rounded-[22px] bg-white p-5 shadow-[0_8px_30px_rgba(22,45,151,0.06)] sm:rounded-[28px] sm:p-7 md:p-8">
             

              <h2 className="mb-4 text-2xl font-extrabold leading-tight tracking-tight text-[#162D97] sm:text-3xl lg:text-[38px]">
                About
                <span className="block text-[#F58220]">Suneecy Lifecare</span>
              </h2>

              <p className="mb-4 text-sm leading-7 text-slate-600 sm:text-base">
                We are a reliable manufacturer & exporter dedicated to supplying
                high-quality products to international markets with efficiency,
                transparency, and trust. Supported by a strong network of
                manufacturers and suppliers, we source and export products that
                comply with global standards and meet specific customer needs.
              </p>

              <p className="mb-6 text-sm leading-7 text-slate-600 sm:text-base">
                Our goal is to foster long-term business relationships by
                maintaining consistent quality, competitive pricing, and
                on-time delivery. With deep industry expertise and a
                customer-focused mindset, we cater to clients across diverse
                countries and sectors.
              </p>

             

              <Link
                href="/about"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#162D97] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-orange-500/20 sm:w-auto sm:px-8"
              >
                Discover Our Story
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SPACING */}
      <div className="h-16 sm:h-20 md:h-28" />
    </section>
  );
}
