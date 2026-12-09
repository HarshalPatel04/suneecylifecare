
import Image from "next/image";
import {
  ArrowRight,
  Globe2,
  ShieldCheck,
  Target,
  Eye,
  Award,
  Handshake,
  TrendingUp,
} from "lucide-react";

import aboutImg from "@/assets/images/About_us_image.png";
import visionIcon from "@/assets/icons/vision 1.png";
import missionIcon from "@/assets/icons/Black.png";

import chooseMain from "@/assets/images/Rectangle 4334.png";
import chooseTop from "@/assets/images/Rectangle 4332.png";
import chooseBottom from "@/assets/images/Rectangle 4333.png";

import team1 from "@/assets/images/parag.png";
import team2 from "@/assets/images/hardik2.png";
import team3 from "@/assets/images/nikhil.png";

const team = [
  {
    image: team1,
    name: "Parag Bhatasana",
    role: "Technical Head",
    desc: "Parag Bhatasana, a B.Pharm and M.Pharm graduate with extensive international experience in drug development, quality assurance, regulatory compliance, and research and passionate about delivering high-quality pharmaceutical solutions and advancing healthcare through science, ethics, and innovation.",
  },
  {
    image: team2,
    name: "Hardik Bhatasana",
    role: "Operation Head",
    desc: "Hardik Bhatasana, a finance professional with significant international experience in financial management, strategic planning, and global business operations also specialize in budgeting, risk management, and financial analysis, and dedicated to driving business growth, enhancing financial strategies on a global scale.",
  },
  {
    image: team3,
    name: "Nikhil Patel",
    role: "Business Head",
    desc: "Nikhil Patel, a MBA in Pharmaceuticals with extensive international experience in the pharmaceutical sector also bring expertise in pharmaceutical management, business strategy, and global operations, with a solid understanding of international market dynamics and regulatory compliance gained through global exposure.",
  },
];

const reasons = [
  {
    no: "01",
    title: "Trusted Quality",
    icon: ShieldCheck,
    text: "Our products uphold the highest standards of safety and efficacy, delivering trusted quality for every patient. Excellence and reliability guide everything we create.",
  },
  {
    no: "02",
    title: "Affordable Pricing",
    icon: TrendingUp,
    text: "We make healthcare accessible by providing high-quality medicines at affordable prices, ensuring everyone can benefit from effective treatments without compromise.",
  },
  {
    no: "03",
    title: "Global Compliance Support",
    icon: Globe2,
    text: "We comply with international regulatory standards, providing reliable global compliance support. Following best practices, we ensure safety, quality, and trust in every market.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* ================= HERO / ABOUT COMPANY ================= */}
      <section className="relative overflow-hidden bg-[#F6FBFF]">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#BFE9FF]/60 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">

          {/* Content */}
          <div className="relative z-10">
           

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#162D97] sm:text-5xl lg:text-6xl">
              About Our
              <span className="block text-orange-500">
                Company
              </span>
            </h1>

            <div className="mt-6 h-1 w-16 rounded-full bg-orange-500" />

            <p className="mt-7 text-sm leading-8 text-slate-600 sm:text-base">
              Suneecy Lifecare is a professionally managed and dynamic
              organization with decades of experience in the pharmaceutical
              field. With a desire of providing opportunities for a better
              life, we work very hard to bring quality drugs to our customers.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">
              We are a reliable merchant exporter dedicated to supplying
              high-quality products to international markets with efficiency,
              transparency and trust.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/products"
                className="group inline-flex items-center gap-3 rounded-full bg-[#162D97] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500"
              >
                Explore Products
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#162D97]/20 bg-white px-7 py-3.5 text-sm font-bold text-[#162D97] transition-all hover:border-orange-400 hover:text-orange-500"
              >
                Contact Us
              </a>
            </div>

           
          </div>

          {/* Image */}
          <div className="relative mx-auto w-full max-w-[570px] lg:max-w-none">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border-[18px] border-[#BFE9FF]/70 sm:-right-7 sm:-top-7 sm:h-40 sm:w-40" />

            <div className="absolute -bottom-7 -left-7 h-40 w-40 rounded-full bg-orange-200/50 blur-3xl" />

            <div className="relative overflow-hidden rounded-[28px] border-[7px] border-white bg-[#EAF7FF] shadow-[0_25px_65px_rgba(22,45,151,0.15)] sm:rounded-[36px] sm:border-[10px]">
              <Image
                src={aboutImg}
                alt="About Suneecy Lifecare"
                priority
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[355px]"
                sizes="(max-width: 1044px) 100vw, 50vw"
              />
            </div>

            
          </div>

        </div>
      </section>

      {/* ================= WHO WE ARE / VISION / MISSION ================= */}
      <section className="relative overflow-hidden bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mx-auto mb-12 max-w-3xl text-center">
          

            <h2 className="text-3xl font-extrabold tracking-tight text-[#162D97] sm:text-4xl lg:text-5xl">
              Who We <span className="text-orange-500">Are?</span>
            </h2>

            <h2 className="mx-auto mt-5 text-md leading-8 text-slate-600">
              Suneecy Lifecare is a world wide pharmaceutical exporter based
              in India, specializing in the international supply of
              high-quality finished formulations, generic drugs, and
              healthcare products.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">

            {/* Vision */}
            <div className="group relative overflow-hidden rounded-[28px] border border-blue-100 bg-[#F6FBFF] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#BFE9FF]/60 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <div className="flex items-center gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Image
                      src={visionIcon}
                      alt="Vision"
                      width={45}
                      height={45}
                      className="h-11 w-11 object-contain"
                    />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-500">
                      Our Direction
                    </p>
                    <h3 className="mt-1 text-2xl font-extrabold text-[#162D97]">
                      Our Vision
                    </h3>
                  </div>
                </div>

                <p className="mt-7 text-sm leading-8 text-slate-600 sm:text-base">
                  To provide safe and affordable medicines to meet global
                  healthcare needs. Driven by a strong commitment to
                  regulatory compliance, robust quality control, we strive
                  to build long-term, trustful partnerships with distributors,
                  hospitals, clinics and government agencies worldwide.
                </p>

                <div className="mt-7 h-1 w-12 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
              </div>
            </div>

            {/* Mission */}
            <div className="group relative overflow-hidden rounded-[28px] border border-blue-100 bg-[#F6FBFF] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-orange-100/60 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <div className="flex items-center gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Image
                      src={missionIcon}
                      alt="Mission"
                      width={45}
                      height={45}
                      className="h-11 w-11 object-contain"
                    />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-500">
                      Our Commitment
                    </p>
                    <h3 className="mt-1 text-2xl font-extrabold text-[#162D97]">
                      Our Mission
                    </h3>
                  </div>
                </div>

                <p className="mt-7 text-sm leading-8 text-slate-600 sm:text-base">
                  With a strong focus on exports, we manage the entire process
                  from regulatory registration to packaging and timely global
                  delivery. We believe in transparency, ethical business
                  practices, and continuous improvement of our processes and
                  product portfolio.
                </p>

                <div className="mt-7 h-1 w-12 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="relative overflow-hidden bg-[#F6FBFF] py-12">
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#BFE9FF]/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">

          {/* Left content */}
          <div>
           

            <h2 className="text-3xl font-extrabold leading-tight text-[#162D97] sm:text-4xl lg:text-5xl">
              Why Choose
              <span className="block text-orange-500">
                Suneecy Lifecare?
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-slate-600 sm:text-base">
              Suneecy Lifecare Pvt. Ltd., we go beyond just supplying
              healthcare products, we aim to build reliable, long-term
              partnerships with our global clients.
            </p>

            <div className="mt-10 space-y-7">
              {reasons.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.no} className="group flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#162D97] text-white shadow-lg shadow-blue-900/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-orange-500">
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0 flex-1 border-b border-blue-100 pb-6">
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-bold text-[#162D97]">
                          {item.title}
                        </h3>
                      </div>

                      <p className="text-md leading-7 text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right image collage */}
          <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border-[16px] border-[#BFE9FF] sm:-right-7 sm:-top-7 sm:h-36 sm:w-36" />

            <div className="relative grid grid-cols-2 items-center gap-4 sm:gap-5">

              <div className="relative col-span-2 overflow-hidden rounded-[26px] border-[6px] border-white shadow-xl sm:rounded-[32px]">
                <Image
                  src={chooseTop}
                  alt="Suneecy Lifecare pharmaceutical operations"
                  className="h-[220px] w-full object-fill transition-transform duration-700 scale-120 hover:scale-130 sm:h-[290px]"
                  sizes="(max-width: 640px) 100vw, 560px"
                />
              </div>

              <div className="relative overflow-hidden rounded-[22px] border-[5px] border-white shadow-lg sm:rounded-[28px]">
                <Image
                  src={chooseMain}
                  alt="Suneecy Lifecare"
                  className="h-[150px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[190px]"
                  sizes="(max-width: 640px) 50vw, 280px"
                />
              </div>

              <div className="relative overflow-hidden rounded-[22px] border-[5px] border-white shadow-lg sm:rounded-[28px]">
                <Image
                  src={chooseBottom}
                  alt="Pharmaceutical products and services"
                  className="h-[150px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[190px]"
                  sizes="(max-width: 640px) 50vw, 280px"
                />
              </div>

            </div>

           
          </div>

        </div>
      </section>

      {/* ================= OUR TEAM ================= */}
      <section className="relative overflow-hidden bg-white py-12">
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#BFE9FF]/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
          

            <h2 className="text-3xl font-extrabold text-[#162D97] sm:text-4xl lg:text-5xl">
              Meet Our <span className="text-orange-500">Team</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Meet the professionals bringing experience, expertise, and
              dedication to Suneecy Lifecare.
            </p>

            <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-orange-500" />
          </div>

          {/* Team cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {team.map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}
          </div>

        </div>
      </section>

      

    </main>
  );
}

/* ================= TEAM CARD ================= */

function TeamCard({ image, name, role, desc }) {
  return (
    <div className="group relative h-full">
      <div className="absolute -inset-1 rounded-[30px] bg-gradient-to-br from-orange-400/30 via-transparent to-blue-500/20 opacity-0 blur-xl transition duration-500 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[26px] border border-[#DCEEFF] bg-white p-6 shadow-[0_5px_25px_rgba(22,45,151,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-orange-300 hover:shadow-[0_20px_45px_rgba(22,45,151,0.12)] sm:p-7">

        {/* Top accent */}
        <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-orange-400 to-[#162D97] transition-transform duration-500 group-hover:scale-x-100" />

        {/* Image */}
        <div className="relative mx-auto mb-6 h-52 w-44 overflow-hidden rounded-[90px] border-[5px] border-[#EAF7FF] bg-[#F6FBFF] shadow-sm transition-all duration-500 group-hover:border-orange-100 sm:h-60 sm:w-48">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 176px, 192px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Name */}
        <h3 className="text-center text-xl font-extrabold text-[#162D97] transition-colors duration-300 group-hover:text-orange-500 sm:text-2xl">
          Mr. {name}
        </h3>

        {/* Role */}
        <div className="mx-auto mt-3 inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-4 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
          <p className="text-xs font-bold text-orange-600 sm:text-sm">
            {role}
          </p>
        </div>

        {/* Description */}
        <p className="mt-5 flex-1 text-center text-wrap text-sm leading-7 text-slate-500">
          {desc}
        </p>

        {/* Bottom accent */}
        <div className="mx-auto mt-7 h-1 w-10 rounded-full bg-orange-400 transition-all duration-500 group-hover:w-20" />
      </div>
    </div>
  );
}
