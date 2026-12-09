
"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

/* Normal Icons */
import hospital from "@/assets/icons/Mask group (1).png";
import supplier from "@/assets/icons/Mask group (3).png";
import government from "@/assets/icons/Mask group (5).png";
import exporter from "@/assets/icons/Mask group (9).png";
import contract from "@/assets/icons/Mask group (7).png";
import temp from "@/assets/icons/Mask group (11).png";

/* Hover Icons */
import hospitalH from "@/assets/icons/Mask group (2).png";
import supplierH from "@/assets/icons/Mask group (4).png";
import governmentH from "@/assets/icons/Mask group (6).png";
import exporterH from "@/assets/icons/Mask group (10).png";
import contractH from "@/assets/icons/Mask group (8).png";
import tempH from "@/assets/icons/Mask group (12).png";

const services = [
  {
    title: "Hospital Supplies",
    icon: hospital,
    hoverIcon: hospitalH,
    desc: "Suneecy Lifecare is committed to supplying superior-quality pharmaceutical products straight to hospitals through a direct and transparent distribution model. Operating as a global exporter, we offer internationally approved, high-standard products to healthcare providers worldwide.",
  },
  {
    title: "Drug Supplier",
    icon: supplier,
    hoverIcon: supplierH,
    desc: "We provide premium-quality, certified pharmaceutical drugs across a wide range of therapeutic categories. All our medicines are manufactured in compliance with strict government regulations to ensure safety, quality, and reliability.",
  },
  {
    title: "Government Supplies",
    icon: government,
    hoverIcon: governmentH,
    desc: "Suneecy Lifecare supplies high-quality pharmaceutical products to government sectors, strictly adhering to regulatory standards. We are committed to delivering safe, effective medicines at affordable prices to support public healthcare.",
  },
  {
    title: "Generic Medicine Exporter",
    icon: exporter,
    hoverIcon: exporterH,
    desc: "We are a leading wholesaler and exporter of generic medicines, delivering high-quality formulations to global markets. Our products use premium ingredients to ensure effective treatment, faster recovery, and patient safety.",
  },
  {
    title: "Contract Manufacturing",
    icon: contract,
    hoverIcon: contractH,
    desc: "We provide dependable pharmaceutical contract manufacturing services, ensuring global-quality standards, full regulatory compliance, and timely delivery through our network of certified and trusted manufacturers.",
  },
  {
    title: "Temperature Maintain Shipments",
    icon: temp,
    hoverIcon: tempH,
    desc: "We maintain strict attention to detail when shipping products to global markets. Each shipment is prepared according to individual requirements, ensuring the safety of our medicines and maintaining optimal storage conditions.",
  },
];

export default function Services() {
  return (
    <section className="relative overflow-hidden bg-[#F6FBFF]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#BFE9FF]/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
         

          <h2 className="text-3xl font-extrabold tracking-tight text-[#162D97] sm:text-4xl lg:text-5xl">
            Pharmaceutical Export
            <span className="block text-orange-500">Services</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Specialising in the global supply of high-quality finished
            formulations, backed by reliable service and a commitment to quality.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-orange-500" />
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((item, index) => (
            <div
              key={item.title}
              className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-[#DCEEFF] bg-white p-6 shadow-[0_5px_25px_rgba(22,45,151,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-[#162D97] hover:bg-[#162D97] hover:shadow-[0_20px_45px_rgba(22,45,151,0.18)] sm:p-7 lg:p-8"
            >
              {/* Card number */}
              <span className="absolute right-6 top-5 text-xs font-bold tracking-widest text-slate-200 transition-colors duration-300 group-hover:text-white/30">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Icon */}
              <div className="relative mb-6 flex h-[88px] w-[88px] items-center justify-center rounded-[22px] text-center mx-auto bg-[#EAF7FF] transition-all duration-500 group-hover:bg-white/10">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={64}
                  height={64}
                  className="h-16 w-16 object-contain transition-all duration-300 group-hover:scale-0 group-hover:opacity-0"
                />

                <Image
                  src={item.hoverIcon}
                  alt=""
                  aria-hidden="true"
                  width={64}
                  height={64}
                  className="absolute h-16 w-16 scale-75 object-contain opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                />
              </div>

              {/* Accent */}
              <div className="mb-4 h-1 w-10 rounded-full mx-auto bg-orange-500 transition-all duration-300 group-hover:w-16" />

              {/* Title */}
              <h3 className="mb-3 text-xl font-bold text-center leading-snug text-[#162D97] transition-colors duration-300 group-hover:text-white">
                {item.title}
              </h3>

              {/* Description */}
              <p className="flex-1 text-sm text-center text-justify leading-7 text-slate-600 transition-colors duration-300 group-hover:text-blue-100">
                {item.desc}
              </p>

              {/* Decorative circle */}
              <div className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full border-[20px] border-[#BFE9FF]/30 opacity-0 transition-all duration-500 group-hover:scale-125 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
