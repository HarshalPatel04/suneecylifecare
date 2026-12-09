
"use client";

import { useEffect, useMemo, useState } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature as topojsonFeature } from "topojson-client";
import {
    Globe2,
    MapPin,
    ArrowUpRight,
    RefreshCw,
    CheckCircle2,
    Clock3,
} from "lucide-react";

import { supabase } from "@/lib/supabase/client";
import GlobalPresenceStats from "./GlobalPresenceStats";

// ISO numeric country IDs used by world-atlas.
const COUNTRY_IDS = {
    DOM: "214",
    PER: "604",
    CHL: "152",
    CRI: "188",
    BOL: "068",
    VEN: "862",
    SDN: "729",
    YEM: "887",
    MMR: "104",
    PHL: "608",
    KHM: "116",
    TTO: "780",
    TUR: "792",
    BRB: "052",
    UKR: "804",
    IND: "356",
};

const MAP_DATA_URL =
    "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const getFlagUrl = (iso2) =>
    `https://flagcdn.com/w40/${iso2.toLowerCase()}.png`;

const LEGEND = [
    {
        label: "Our Office",
        description: "Head office location",
        color: "#F97316",
    },
    {
        label: "Present Countries",
        description: "Active market presence",
        color: "#2563EB",
    },
    {
        label: "Under Registration",
        description: "Registration in progress",
        color: "#22c55e",
    },
];

export default function GlobalPresenceMap() {
    const [countries, setCountries] = useState([]);

    const [settings, setSettings] = useState({
        title: "Global Presence",
        description:
            "Embarking on a global journey, we have established an impactful presence across diverse continents.",
    });

    const [mapFeatures, setMapFeatures] = useState([]);
    const [tooltip, setTooltip] = useState(null);
    const [hoveredCountry, setHoveredCountry] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadMap() {
            setLoading(true);
            setError("");

            try {
                const [countryResult, settingsResult, mapResponse] =
                    await Promise.all([
                        supabase
                            .from("global_presence_countries")
                            .select("country_name, iso_a2, iso_a3, flag_emoji, status")
                            .eq("is_active", true),

                        supabase
                            .from("global_presence_settings")
                            .select("title, description")
                            .eq("id", 1)
                            .maybeSingle(),

                        fetch(MAP_DATA_URL),
                    ]);

                if (countryResult.error) throw countryResult.error;

                if (!mapResponse.ok) {
                    throw new Error("Unable to load world map data.");
                }

                const topology = await mapResponse.json();

                const world = topojsonFeature(
                    topology,
                    topology.objects.countries
                );

                if (cancelled) return;

                setCountries(countryResult.data || []);

                if (settingsResult.data) {
                    setSettings({
                        title: settingsResult.data.title || "Global Presence",
                        description: settingsResult.data.description || "",
                    });
                }

                const projection = geoNaturalEarth1().fitSize(
                    [960, 500],
                    world
                );

                const pathGenerator = geoPath(projection);

                const features = world.features
                    .filter(
                        (item) =>
                            item.id != null &&
                            /^\d+$/.test(String(item.id))
                    )
                    .map((item) => ({
                        id: String(item.id).padStart(3, "0"),
                        path: pathGenerator(item),
                    }));

                setMapFeatures(features);
            } catch (err) {
                if (!cancelled) {
                    console.error("Global Presence error:", err);
                    setError(
                        err.message ||
                        "Something went wrong while loading the map."
                    );
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        loadMap();

        return () => {
            cancelled = true;
        };
    }, []);

    const countryMap = useMemo(
        () =>
            new Map(
                countries
                    .filter((country) => COUNTRY_IDS[country.iso_a3])
                    .map((country) => [
                        COUNTRY_IDS[country.iso_a3],
                        country,
                    ])
            ),
        [countries]
    );

    const presentCount = countries.filter(
        (country) => country.status === "present"
    ).length;

    const registrationCount = countries.filter(
        (country) => country.status === "under_registration"
    ).length;

    function handleCountryHover(event, country, id) {
        if (!country) return;

        const svg = event.currentTarget.ownerSVGElement;
        const rect = svg.getBoundingClientRect();

        const svgX =
            ((event.clientX - rect.left) / rect.width) * 960;

        const svgY =
            ((event.clientY - rect.top) / rect.height) * 500;

        setHoveredCountry(id);

        setTooltip({
            country,
            x: svgX,
            y: svgY,
        });
    }

    function handleCountryLeave() {
        setTooltip(null);
        setHoveredCountry(null);
    }

    return (
        <section className="overflow-hidden bg-white">

            {/* =========================================
          HERO SECTION
      ========================================= */}
            <div className="relative isolate overflow-hidden bg-[#101F50] text-white">

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(37,99,235,0.35),transparent_35%),radial-gradient(circle_at_10%_100%,rgba(249,115,22,0.15),transparent_35%)]" />

                <div className="absolute -right-32 -top-40 h-96 w-96 rounded-full border border-white/10" />
                <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />

                <div className="relative mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 lg:py-28">


                    <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                        Connecting Healthcare
                        <span className="block text-orange-400">
                            Across The Globe.
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-md leading-8 text-blue-100/75 sm:text-lg">
                        {settings.description}
                    </p>

                    <a
                        href="#world-map"
                        className="group mt-9 inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-950/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600"
                    >
                        Explore Our Presence
                        <ArrowUpRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </a>

                </div>
            </div>

            {/* =========================================
          WORLD MAP SECTION
      ========================================= */}
            <div
                id="world-map"
                className="scroll-mt-20 bg-[#F6F9FF] px-5 py-20 sm:px-8 lg:py-24"
            >

                <div className="mx-auto max-w-7xl">

                    {/* Heading */}
                    <div className="mb-12 text-center">

                        <h2 className="mt-3 text-3xl font-bold text-[#162D97] sm:text-4xl">
                            Explore Our Worldwide Presence
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                            Discover the countries where Suneecy Lifecare has established
                            its presence and continues to expand its global reach.
                        </p>

                    </div>


                    {/* MAP CARD */}
                    <div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-[0_20px_70px_rgba(22,45,151,0.08)]">

                        {/* Map header */}

                            <div className="mx-auto p-6">
                                <h3 className="mt-2 text-4xl text-center mx-auto font-bold text-[#162D97]">
                                    {settings.title}
                                </h3>
                            </div>

                        {/* Legend */}
                        <div className="relative z-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 border-b border-slate-100 bg-[#FBFCFF] px-5 py-6">

                            {LEGEND.map((item) => (
                                <div
                                    key={item.label}
                                    className="group flex items-center gap-3"
                                >
                                    <span
                                        className="h-3.5 w-4.5 rounded-full ring-4 ring-slate-100 transition-transform duration-300 group-hover:scale-125"
                                        style={{ backgroundColor: item.color }}
                                    />

                                    <div>
                                        <p className="text-md font-bold text-slate-700">
                                            {item.label}
                                        </p>
                                        <p className="mt-0.5 text-[10px] text-slate-400">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}

                        </div>

                        {/* Map content */}
                        <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,#F2F7FF_0%,#FFFFFF_75%)] p-3 sm:p-6 lg:p-10">

                            {/* Decorative background circles */}
                            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-100/60" />
                            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-100/50" />

                            {loading && (
                                <div className="relative flex min-h-[350px] flex-col items-center justify-center gap-5">

                                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-[#162D97]">
                                        <Globe2 size={38} className="animate-pulse" />
                                        <span className="absolute inset-0 animate-ping rounded-full border border-blue-200 opacity-40" />
                                    </div>

                                    <div className="text-center">
                                        <p className="font-semibold text-[#162D97]">
                                            Preparing Our Global Map
                                        </p>
                                        <p className="mt-2 text-xs text-slate-400">
                                            Loading country information...
                                        </p>
                                    </div>

                                </div>
                            )}

                            {error && (
                                <div className="relative flex min-h-[350px] flex-col items-center justify-center text-center">

                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                                        <RefreshCw size={28} />
                                    </div>

                                    <h3 className="mt-5 text-lg font-bold text-slate-800">
                                        Unable to Load World Map
                                    </h3>

                                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                                        {error}
                                    </p>

                                    <button
                                        onClick={() => window.location.reload()}
                                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#162D97] px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
                                    >
                                        <RefreshCw size={15} />
                                        Try Again
                                    </button>

                                </div>
                            )}

                            {!loading && !error && (
                                <div className="relative w-full">

                                    <svg
                                        viewBox="0 0 960 500"
                                        role="img"
                                        aria-label="World map showing Suneecy Lifecare global presence"
                                        className="relative z-[1] h-auto w-full overflow-visible"
                                        onMouseLeave={handleCountryLeave}
                                    >
                                        {mapFeatures.map((item) => {
                                            const country = countryMap.get(item.id);
                                            const isOffice = item.id === COUNTRY_IDS.IND;

                                            const isPresent =
                                                country?.status === "present";

                                            const isUnderRegistration =
                                                country?.status === "under_registration";

                                            const isActive =
                                                Boolean(country) || isOffice;

                                            const isHovered =
                                                hoveredCountry === item.id;

                                            const fill = isOffice
                                                ? "#F97316"
                                                : isPresent
                                                    ? "#2563EB"
                                                    : isUnderRegistration
                                                        ? "#22c55e"
                                                        : "#E8EDF5";

                                            const hoverCountry =
                                                country ||
                                                (isOffice
                                                    ? {
                                                        country_name: "India",
                                                        iso_a2: "IN",
                                                        status: "office",
                                                    }
                                                    : null);

                                            return (
                                                <path
                                                    key={item.id}
                                                    d={item.path || ""}
                                                    fill={fill}
                                                    stroke={isHovered ? "#FFFFFF" : "#FFFFFF"}
                                                    strokeWidth={isHovered ? "2.2" : "1"}
                                                    strokeLinejoin="round"
                                                    className={`transition-[fill,stroke-width,opacity] duration-200 ${isActive
                                                            ? "cursor-pointer hover:brightness-110"
                                                            : ""
                                                        }`}
                                                    style={{
                                                        filter: isHovered
                                                            ? "drop-shadow(0px 2px 4px rgba(15, 35, 90, 0.22))"
                                                            : "none",
                                                    }}
                                                    onMouseEnter={(event) =>
                                                        handleCountryHover(
                                                            event,
                                                            hoverCountry,
                                                            item.id
                                                        )
                                                    }
                                                    onMouseMove={(event) =>
                                                        handleCountryHover(
                                                            event,
                                                            hoverCountry,
                                                            item.id
                                                        )
                                                    }
                                                >
                                                    {isActive && (
                                                        <title>
                                                            {isOffice
                                                                ? "India — Our Office"
                                                                : `${country.country_name} — ${isPresent
                                                                    ? "Present"
                                                                    : isUnderRegistration
                                                                        ? "Under Registration"
                                                                        : "Global Presence"
                                                                }`}
                                                        </title>
                                                    )}
                                                </path>
                                            );
                                        })}
                                    </svg>

                                    {/* HOVER TOOLTIP */}
                                    {tooltip && (
                                        <div
                                            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[115%] rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-[0_10px_35px_rgba(15,35,90,0.16)]"
                                            style={{
                                                left: `${Math.min(
                                                    88,
                                                    Math.max(12, (tooltip.x / 960) * 100)
                                                )}%`,
                                                top: `${Math.max(
                                                    8,
                                                    (tooltip.y / 500) * 100
                                                )}%`,
                                            }}
                                        >
                                            <div className="flex items-center gap-3 whitespace-nowrap">

                                                <img
                                                    src={getFlagUrl(tooltip.country.iso_a2)}
                                                    alt={`${tooltip.country.country_name} flag`}
                                                    width="32"
                                                    height="22"
                                                    className="h-[22px] w-8 rounded-sm border border-slate-100 object-cover"
                                                />

                                                <div>
                                                    <p className="text-xs font-bold text-slate-800">
                                                        {tooltip.country.country_name}
                                                    </p>

                                                    <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                                                        {tooltip.country.status === "office"
                                                            ? "Our Head Office"
                                                            : tooltip.country.status === "present"
                                                                ? "Present Country"
                                                                : "Under Registration"}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="absolute left-1/2 top-full -translate-x-1/2 border-8 border-transparent border-t-white" />
                                        </div>
                                    )}

                                </div>
                            )}

                        </div>

                        {/* Map footer */}
                        {!loading && !error && (
                            <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 bg-white px-6 py-5 sm:flex-row sm:px-9">

                                <div className="flex items-center gap-2 text-xs text-slate-400">
                                    <CheckCircle2 size={15} className="text-green-500" />
                                    Explore our countries by hovering over the map.
                                </div>

                                <div className="flex items-center gap-2 text-xs font-medium text-[#162D97]">
                                    <MapPin size={14} className="text-orange-500" />
                                    Head Office: India
                                </div>

                            </div>
                        )}

                    </div>
                </div>
            </div>

            {/* =========================================
          STATISTICS
      ========================================= */}
            <div className="bg-white px-5 py-16 sm:px-8 lg:py-20">
                <div className="mx-auto max-w-7xl">
                    <GlobalPresenceStats countries={countries} />
                </div>
            </div>

        </section>
    );
}
