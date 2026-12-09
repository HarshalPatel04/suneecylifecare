"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";

export default function TestSupabasePage() {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchCountries() {
            const { data, error } = await supabase
                .from("global_presence_countries")
                .select("country_name, iso_a3, flag_emoji")
                .eq("is_active", true)
                .order("country_name");

            if (error) {
                setError(error.message);
            } else {
                setCountries(data || []);
            }

            setLoading(false);
        }

        fetchCountries();
    }, []);

    return (
        <main className="min-h-screen bg-white p-8">
            <h1 className="mb-6 text-3xl font-bold">Supabase Connection Test</h1>

            {loading && <p>Loading countries...</p>}

            {error && <p className="text-red-600">Error: {error}</p>}

            {!loading && !error && (
                <>
                    <p className="mb-5 text-green-700">
                        Connected successfully — {countries.length} countries found.
                    </p>

                    <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                        {countries.map((country) => (
                            <div
                                key={country.iso_a3}
                                className="rounded-lg border p-4"
                            >
                                <span className="mr-3">{country.flag_emoji}</span>
                                {country.country_name}
                            </div>
                        ))}
                    </div>
                </>
            )}
        </main>
    );
}