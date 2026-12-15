
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import location from "@/assets/icons/Location.png";
import call from "@/assets/icons/Call.png";
import email from "@/assets/icons/Email.png";
import thankYouImg from "@/assets/images/Group 126.png";
import like from "@/assets/icons/like.png";
import countries from "@/data/countries";

import isoCountries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { getCountryCallingCode } from "libphonenumber-js";

const countryAliases = {
  "United States": ["USA", "US", "America"],
  "United Kingdom": ["UK", "GB", "Britain"],
  "United Arab Emirates": ["UAE", "AE", "Emirates"],
  "India": ["IND", "IN"],
  "Australia": ["AUS"],
  "Canada": ["CAN"],
  "New Zealand": ["NZ"],
  "South Africa": ["SA"],
  "Saudi Arabia": ["KSA"],
  "Germany": ["DE"],
};

const filterCountries = (search) => {
  const query = search.trim().toLowerCase();

  if (!query) return countries;

  return countries.filter((country) => {
    const nameMatches = country.toLowerCase().includes(query);

    const aliasMatches = (countryAliases[country] || []).some(
      (alias) => alias.toLowerCase().includes(query)
    );

    return nameMatches || aliasMatches;
  });
};


isoCountries.registerLocale(enLocale);

const contactDetails = [
  {
    title: "Email Us",
    subtitle: "Send us your enquiry",
    value: "info@suneecylifecare.com",
    href: "mailto:info@suneecylifecare.com",
    icon: Mail,
  },
  {
    title: "Call Us",
    subtitle: "Speak directly with our team",
    value: "+91 997-954-7880",
    secondary: "+91 997-454-7880",
    href: "tel:+919979547880",
    icon: Phone,
  },
  {
    title: "Visit Us",
    subtitle: "Our corporate office",
    value: "421, Golden Plaza, Nr. Amar Jawan Circle, Nikol, Ahmedabad, Gujarat 380049, India.",
    href: "https://maps.app.goo.gl/Z9vCkY2GR7Qw2Dei7",
    icon: MapPin,
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 focus:border-[#162D97] focus:ring-4 focus:ring-blue-100";

function getDialCode(countryName) {
  if (!countryName) return "";

  const isoCode = isoCountries.getAlpha2Code(countryName, "en");

  if (!isoCode) return "";

  try {
    return `+${getCountryCallingCode(isoCode)}`;
  } catch {
    return "";
  }
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [countrySearch, setCountrySearch] = useState("");
  const [showCountries, setShowCountries] = useState(false);

  const [form, setForm] = useState({
    company: "",
    name: "",
    email: "",
    country: "",
    message: "",
  });

  const [phone, setPhone] = useState("");
  const [phoneCode, setPhoneCode] = useState("");

  const updateForm = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "country") {
      setPhoneCode(getDialCode(value));
    }
  };




  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

      if (!accessKey) {
        throw new Error("Contact form configuration is missing.");
      }

      const payload = {
        access_key: accessKey,
        subject: `New Contact Enquiry - ${form.name}`,
        from_name: "Suneecy Lifecare Website",
        email: form.email,
        Company: form.company,
        Name: form.name,
        Country: form.country,
        Phone: `${phoneCode} ${phone}`.trim(),
        Message: form.message,
        botcheck: "",
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Unable to send your enquiry.");
      }

      setSubmitted(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      console.error("Contact form error:", err);
      setError(
        err.message || "Unable to send your enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };


  return (
    <main className="overflow-hidden bg-white">

      {/* =========================================
          HERO
      ========================================= */}
      <section className="relative isolate overflow-hidden bg-[#111F50] text-white">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.32),transparent_35%),radial-gradient(circle_at_10%_100%,rgba(249,115,22,0.16),transparent_35%)]" />

        <div className="absolute -right-24 -top-40 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-28 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-100">
              <MessageCircle size={15} className="text-orange-400" />
              WE WOULD LOVE TO HEAR FROM YOU
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Let's Start a
              <span className="block text-orange-400">Conversation.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/75 sm:text-lg">
              Have a question, business enquiry, or partnership opportunity?
              Get in touch with Suneecy Lifecare. Our team will be happy to
              connect with you.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact-form"
                className="group inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-950/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600"
              >
                Send an Enquiry
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="tel:+919979547880"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-white/50 hover:bg-white/10"
              >
                <Phone size={16} />
                Call Us
              </a>
            </div>
          </div>

          {/* Hero information panel */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-400/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.08] p-8 backdrop-blur-xl sm:p-9">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 shadow-lg shadow-orange-950/30">
                <Globe2 size={27} />
              </div>

              <p className="mt-7 text-xs font-bold tracking-[0.2em] text-orange-300">
                CONNECT WITH SUNEECY
              </p>

              <h2 className="mt-3 text-2xl font-bold leading-snug sm:text-3xl">
                Every great partnership starts with a conversation.
              </h2>

              <p className="mt-4 text-sm leading-7 text-blue-100/65">
                Whether you are looking for product information or exploring
                business opportunities, we are ready to hear from you.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/10 pt-7">

                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    <Mail size={19} />
                  </div>
                  <div>
                    <p className="text-xs text-blue-200/60">Email us</p>
                    <p className="mt-1 text-sm font-semibold">
                      info@suneecylifecare.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    <Phone size={19} />
                  </div>
                  <div>
                    <p className="text-xs text-blue-200/60">Call us</p>
                    <p className="mt-1 text-sm font-semibold">
                      +91 997-954-7880
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <p className="text-xs text-blue-200/60">Our location</p>
                    <p className="mt-1 text-sm font-semibold">
                      Ahmedabad, Gujarat, India
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          CONTACT FORM
      ========================================= */}
      <section
        id="contact-form"
        className="scroll-mt-24 px-5 py-12"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">


            <h2 className="mt-3 text-3xl font-bold text-[#162D97] sm:text-4xl">
              Send Us a Message
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Fill out the form below and share your enquiry with us.
              We look forward to connecting with you.
            </p>
          </div>

          <div className="grid overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-[0_20px_70px_rgba(15,35,90,0.08)] lg:grid-cols-[0.75fr_1.25fr]">

            {/* LEFT SIDE */}
            <div className="relative isolate overflow-hidden bg-[#162D75] p-8 text-white sm:p-10 lg:p-12">

              <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 -z-10 h-72 w-72 rounded-full bg-orange-500/15 blur-3xl" />

              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500">
                <Sparkles size={23} />
              </div>

              <h3 className="mt-7 text-2xl font-bold leading-snug sm:text-3xl">
                How Can We
                <span className="block text-orange-400">Help You?</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-blue-100/70">
                We value every enquiry. Share your requirements with us and
                let us understand how we can assist you.
              </p>

              <div className="mt-10 space-y-7">

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Share Your Enquiry</h4>
                    <p className="mt-1 text-xs leading-6 text-blue-100/60">
                      Tell us about your requirements and interests.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Personalised Assistance</h4>
                    <p className="mt-1 text-xs leading-6 text-blue-100/60">
                      Our team can review your enquiry and guide you.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    <Globe2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Explore Opportunities</h4>
                    <p className="mt-1 text-xs leading-6 text-blue-100/60">
                      Let's explore how we can work together.
                    </p>
                  </div>
                </div>

              </div>

              <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.07] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
                  SUNEECY LIFECARE
                </p>
                <p className="mt-2 text-sm leading-6 text-blue-100/70">
                  Committed to quality pharmaceutical solutions and
                  meaningful business relationships.
                </p>
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div className="p-6 sm:p-9 lg:p-12">

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">

                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div>
                    <h3 className="text-xl font-bold text-slate-800">
                      Enquiry Form
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Please provide your details below.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">

                    {/* COMPANY */}
                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Company Name <span className="text-orange-500">*</span>
                      </label>
                      <input
                        required
                        name="company"
                        placeholder="Enter your company name"
                        className={inputClass}
                        value={form.company}
                        onChange={updateForm}
                      />
                    </div>

                    {/* NAME */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Your Name <span className="text-orange-500">*</span>
                      </label>
                      <input
                        required
                        name="name"
                        placeholder="Enter your name"
                        className={inputClass}
                        value={form.name}
                        onChange={updateForm}
                      />
                    </div>

                    {/* COUNTRY */}

                    {/* COUNTRY AUTOCOMPLETE */}
                    <div className="relative">
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Country <span className="text-orange-500">*</span>
                      </label>

                      <input
                        required
                        type="text"
                        value={countrySearch}
                        placeholder="Search country..."
                        className={inputClass}
                        autoComplete="off"
                        onFocus={() => setShowCountries(true)}
                        onChange={(e) => {
                          setCountrySearch(e.target.value);
                          setShowCountries(true);

                          setForm((prev) => ({
                            ...prev,
                            country: "",
                          }));

                          setPhoneCode("");
                        }}
                      />

                      {showCountries && (
                        <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-60 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
                          {filterCountries(countrySearch).length > 0 ? (
                            filterCountries(countrySearch).map((country) => (
                              <button
                                key={country}
                                type="button"
                                onClick={() => {
                                  setForm((prev) => ({
                                    ...prev,
                                    country,
                                  }));

                                  setCountrySearch(country);
                                  setPhoneCode(getDialCode(country));
                                  setShowCountries(false);
                                }}
                                className="w-full px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-blue-50 hover:text-[#162D97]"
                              >
                                {country}
                              </button>
                            ))
                          ) : (
                            <p className="px-4 py-3 text-sm text-slate-400">
                              No countries found.
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* PHONE */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Phone Number <span className="text-orange-500">*</span>
                      </label>

                      <div className="flex w-full overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-blue-300 focus-within:border-[#162D97] focus-within:ring-4 focus-within:ring-blue-100">

                        {/* Country calling code */}
                        <div className="flex min-w-[75px] items-center justify-center border-r border-slate-200 bg-[#F6FBFF] px-3 text-sm font-bold text-[#162D97]">
                          {phoneCode || "+91"}
                        </div>

                        {/* Phone number */}
                        <input
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/[^\d\s()-]/g, ""))}
                          placeholder="Enter phone number"
                          className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                        />

                      </div>

                      <p className="mt-2 text-xs text-slate-400">
                        Country code automatically updates when you select a country.
                      </p>
                    </div>

                    {/* EMAIL */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Email Address <span className="text-orange-500">*</span>
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        className={inputClass}
                        value={form.email}
                        onChange={updateForm}
                      />
                    </div>

                    {/* MESSAGE */}
                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Your Message
                      </label>
                      <textarea
                        name="message"
                        rows={5}
                        placeholder="Tell us how we can help you..."
                        className={`${inputClass} resize-y`}
                        value={form.message}
                        onChange={updateForm}
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex w-full items-center justify-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Sending Your Message...
                      </>
                    ) : (
                      <>
                        Submit Enquiry
                        <Send
                          size={17}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs leading-6 text-slate-400">
                    By submitting this form, you agree to share your
                    information with Suneecy Lifecare for the purpose of
                    responding to your enquiry.
                  </p>

                </form>
              ) : (

                /* SUCCESS STATE */
                <div className="flex min-h-[560px] flex-col items-center justify-center px-4 py-12 text-center">

                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                    <CheckCircle2 size={38} />
                  </div>

                  <Image
                    src={thankYouImg}
                    alt="Thank you"
                    className="my-5 w-52 object-contain sm:w-60"
                  />

                  <h3 className="text-3xl font-bold text-[#162D97]">
                    Thank You!
                  </h3>

                  <Image
                    src={like}
                    alt=""
                    className="mt-4 w-10 object-contain"
                  />

                  <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
                    Your enquiry has been submitted successfully. We
                    appreciate your interest in Suneecy Lifecare.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        company: "",
                        name: "",
                        email: "",
                        country: "",
                        message: "",
                      });
                      setPhone("");
                      setCountrySearch("");
                      setShowCountries(false);
                      setPhoneCode("");
                      setPhoneCode("");
                    }}
                    className="mt-8 rounded-full border border-blue-200 px-6 py-3 text-sm font-semibold text-[#162D97] transition-all hover:border-orange-400 hover:bg-orange-50 hover:text-orange-600"
                  >
                    Send Another Enquiry
                  </button>

                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          CONTACT INFORMATION
      ========================================= */}
      <section className="bg-[#F5F8FE] px-5 py-12">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">


            <h2 className="mt-3 text-3xl font-bold text-[#162D97] sm:text-4xl">
              Reach Out To Us
            </h2>

            <p className="mt-4 text-sm text-slate-500 sm:text-base">
              Choose the most convenient way to connect with our team.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.title === "Visit Us" ? "_blank" : undefined}
                  rel={item.title === "Visit Us" ? "noopener noreferrer" : undefined}
                  className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10 sm:p-8"
                >
                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-50 transition-all duration-500 group-hover:scale-150 group-hover:bg-orange-50" />

                  <div className="relative">

                    <div className="flex h-14 w-14 items-center mx-auto justify-center rounded-2xl bg-blue-50 text-[#162D97] transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-orange-500 group-hover:text-white">
                      <Icon size={25} />
                    </div>

                    <div className="mt-7 flex items-center justify-between">
                      <h3 className="text-2xl font-bold text-center mx-auto text-slate-800">
                        {item.title}
                      </h3>

                      <ArrowUpRight
                        size={19}
                        className="text-slate-300 transition-all text-center duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange-500"
                      />
                    </div>

                    <p className="mt-2 text-md text-center text-slate-400">
                      {item.subtitle}
                    </p>

                    <p className="mt-5 break-words text-md text-center font-semibold leading-7 text-[#162D97]">
                      {item.value}
                    </p>

                    {item.secondary && (
                      <p className="mt-1 text-sm text-center font-semibold text-[#162D97]">
                        {item.secondary}
                      </p>
                    )}

                    <div className="mt-7 h-1 w-10 rounded-full mx-auto bg-orange-400 transition-all duration-300 group-hover:w-20" />

                  </div>
                </a>
              );
            })}

          </div>
        </div>
      </section>

    </main>
  );
}
