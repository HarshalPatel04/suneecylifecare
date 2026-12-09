
"use client";

import { Globe2, Pill, Users } from "lucide-react";

const stats = [
    {
        value: "13+",
        label: "Countries",
        description: "Our global pharmaceutical reach",
        icon: Globe2,
    },
    {
        value: "50+",
        label: "Dosage Forms",
        description: "Diverse pharmaceutical formulations",
        icon: Pill,
    },
    {
        value: "20+",
        label: "Happy Clients",
        description: "Building trusted global partnerships",
        icon: Users,
    },
];

export default function GlobalPresenceStats() {
    return (
        <section className="relative overflow-hidden bg-[#F0FBF5] px-5 py-16 md:px-10">

            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/50 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-orange-100/40 blur-3xl" />

            <div className="relative mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-14 text-center">

                    <h2 className="mx-auto max-w-4xl text-3xl font-bold leading-tight text-[#17377F] md:text-4xl lg:text-5xl">
                        Delivering Reliable Pharmaceutical Solutions Worldwide
                    </h2>

                  </div>

                {/* Statistic Cards */}
                <div className="grid gap-6 md:grid-cols-3 md:gap-8">

                    {stats.map((stat, index) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className="group relative overflow-hidden rounded-2xl border border-white bg-white p-7 shadow-[0_8px_30px_rgba(23,55,127,0.05)] transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-[0_20px_45px_rgba(23,55,127,0.12)] md:p-9"
                            >
                                {/* Top accent */}
                                <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-orange-400 to-orange-600 transition-transform duration-300 group-hover:scale-x-100" />

                                {/* Decorative circle */}
                                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-orange-50 opacity-0 transition-all duration-500 group-hover:scale-150 group-hover:opacity-100" />

                                <div className="relative mx-auto">

                                    {/* Icon */}
                                    <div className="mb-8 flex h-16 w-16 items-center mx-auto justify-center rounded-2xl bg-orange-50 text-orange-500 transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-orange-500 group-hover:text-white">
                                        <Icon size={30} strokeWidth={1.7} />
                                    </div>

                                    {/* Number */}
                                    <div className="flex items-baseline gap-2 mx-auto">
                                        <span className="text-5xl font-bold tracking-tight mx-auto text-[#22c55e] transition-colors duration-300 group-hover:text-orange-500 md:text-6xl">
                                            {stat.value}
                                        </span>
                                    </div>

                                    {/* Label */}
                                    <h3 className="mt-4 text-3xl font-bold text-[#17377F] text-center mx-auto">
                                        {stat.label}
                                    </h3>

                                    {/* Description */}
                                    <p className="mt-3 max-w-xs text-lg leading-6 text-gray-500 text-center mx-auto">
                                        {stat.description}
                                    </p>

                                </div>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}
