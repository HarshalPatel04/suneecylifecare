
"use client";

import { useRef, useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronDown,
  FileText,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Users,
  X,
} from "lucide-react";

import { supabase } from "@/lib/supabase/client";

const departments = [
  "Sales",
  "Quality Assurance",
  "Production",
  "Research & Development",
  "Regulatory Affairs",
  "HR & Administration",
  "Supply Chain",
  "Marketing",
  "Export / International Business",
];

const highlights = [
  {
    icon: Users,
    title: "Collaborative Culture",
    description: "Work alongside passionate people who believe in teamwork.",
  },
  {
    icon: Sparkles,
    title: "Growth Opportunities",
    description: "Build your skills and take the next step in your career.",
  },
  {
    icon: HeartHandshake,
    title: "Meaningful Work",
    description: "Be part of a team working towards better healthcare.",
  },
];

export default function CareerPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    position: "",
    description: "",
  });

  const [resume, setResume] = useState(null);

  const updateForm = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFile = (file) => {
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    const extensionValid = /\.(pdf|doc|docx)$/i.test(file.name);

    if (!allowedTypes.includes(file.type) && !extensionValid) {
      alert("Please upload a PDF, DOC, or DOCX file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Resume size must be less than 5 MB.");
      return;
    }

    setResume(file);
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume) {
      alert("Please upload your resume.");
      return;
    }

    setLoading(true);

    try {
      // 1. Upload resume to private Supabase Storage
      const resumeData = new FormData();
      resumeData.append("resume", resume);

      const { data: uploadResult, error: uploadError } =
        await supabase.functions.invoke("upload-career-resume", {
          body: resumeData,
        });

      if (uploadError) {
        throw new Error(uploadError.message || "Resume upload failed.");
      }

      if (!uploadResult?.success || !uploadResult?.resumeUrl) {
        throw new Error(uploadResult?.message || "Could not upload your resume.");
      }

      // 2. Send application details and resume link through Web3Forms
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

      if (!accessKey) {
        throw new Error("Web3Forms configuration is missing.");
      }

      const payload = {
        access_key: accessKey,
        subject: `New Career Application - ${form.name}`,
        from_name: "Suneecy Lifecare Careers",
        email: form.email,

        Name: form.name,
        Email: form.email,
        Phone: form.phone,
        Department: form.department,
        Position: form.position,
        Description: form.description || "Not provided",
        Resume_File: uploadResult.fileName,
        Resume_Download_Link: uploadResult.resumeUrl,
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Application email could not be sent.");
      }

      // 3. Show success screen only after both operations succeed
      setSubmitted(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      console.error("Career application error:", error);
      alert(error.message || "Unable to submit your application. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 focus:border-[#162D97] focus:ring-4 focus:ring-blue-100";

  return (
    <main className="overflow-hidden bg-white">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#101F59] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.4),transparent_35%),radial-gradient(circle_at_10%_100%,rgba(249,115,22,0.18),transparent_35%)]" />

        <div className="absolute -right-32 -top-40 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-100 backdrop-blur">
              <Sparkles size={15} className="text-orange-400" />
              CAREERS AT SUNEECY LIFECARE
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              Build Your Future.
              <span className="mt-2 block text-orange-400">
                Make An Impact.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Great things happen when passionate people come together.
              Explore opportunities at Suneecy Lifecare and take the next
              step in your professional journey.
            </p>

            <a
              href="#apply"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-950/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-xl"
            >
              Explore Opportunities
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-400/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.08] p-7 shadow-2xl backdrop-blur-xl sm:p-9">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 shadow-lg shadow-orange-950/30">
                <BriefcaseBusiness size={27} />
              </div>

              <p className="text-sm font-medium text-blue-200">
                YOUR NEXT CHAPTER STARTS HERE
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-snug">
                Bring your talent.
                <br />
                Grow with us.
              </h2>

              <p className="mt-4 text-sm leading-7 text-blue-100/70">
                We welcome motivated individuals who are ready to learn,
                contribute and grow with our team.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-7">
                <div className="flex items-center gap-3 text-sm text-blue-100">
                  <CheckCircle2 size={18} className="text-orange-400" />
                  Professional development
                </div>
                <div className="flex items-center gap-3 text-sm text-blue-100">
                  <CheckCircle2 size={18} className="text-orange-400" />
                  Collaborative environment
                </div>
                <div className="flex items-center gap-3 text-sm text-blue-100">
                  <CheckCircle2 size={18} className="text-orange-400" />
                  Opportunities to make a difference
                </div>
              </div>

              <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full border-[16px] border-orange-400/10" />
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="relative bg-[#F7F9FD] px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-11 text-center">
            <h2 className="mt-3 text-3xl font-bold text-[#162D97] sm:text-4xl">
              Grow With Purpose
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              We believe in creating an environment where people can
              contribute, collaborate and build meaningful careers.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/10"
                >
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-blue-50 transition-all duration-500 group-hover:scale-150 group-hover:bg-orange-50" />

                  <div className="relative">
                    <div className="flex h-14 w-14 items-center mx-auto justify-center rounded-2xl bg-blue-50 text-[#162D97] transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-orange-500 group-hover:text-white">
                      <Icon size={25} />
                    </div>

                    <h3 className="mt-6 text-xl mx-auto text-center font-bold text-slate-800">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-md mx-auto text-center leading-7 text-slate-500">
                      {item.description}
                    </p>

                    <div className="mt-6 h-1 w-10 rounded-full mx-auto bg-orange-400 transition-all duration-300 group-hover:w-20" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPLICATION SECTION */}
      <section id="apply" className="scroll-mt-24 px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mt-3 text-3xl font-bold text-[#162D97] sm:text-4xl">
              Apply For A Position
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              Tell us a little about yourself. We would love to hear from you.
            </p>
          </div>

          <div className="grid overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-[0_20px_70px_rgba(15,35,90,0.09)] lg:grid-cols-[0.75fr_1.25fr]">
            {/* LEFT INFO PANEL */}
            <div className="relative isolate overflow-hidden bg-[#14296F] p-8 text-white sm:p-10 lg:p-12">
              <div className="absolute -right-24 -top-20 -z-10 h-72 w-72 rounded-full bg-blue-500/30 blur-3xl" />
              <div className="absolute -bottom-24 -left-20 -z-10 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />

              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500">
                <Building2 size={23} />
              </div>

              <h3 className="mt-7 text-2xl font-bold leading-snug sm:text-3xl">
                Let's Build Something
                <span className="block text-orange-400">Meaningful Together.</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-blue-100/75">
                Submit your details and our team can get in touch with you
                regarding relevant career opportunities.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Share Your Experience</h4>
                    <p className="mt-1 text-xs leading-6 text-blue-100/60">
                      Tell us about your background and skills.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    <Users size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Connect With Our Team</h4>
                    <p className="mt-1 text-xs leading-6 text-blue-100/60">
                      We will review your application.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Your Details Are Important</h4>
                    <p className="mt-1 text-xs leading-6 text-blue-100/60">
                      Please provide accurate application information.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.07] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-300">
                  A LITTLE NOTE
                </p>
                <p className="mt-2 text-sm leading-6 text-blue-100/75">
                  Don't see a role that matches your profile? You can still
                  submit your details and let us know your area of interest.
                </p>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="p-6 sm:p-9 lg:p-12">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-7">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">
                      Application Details
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Fields marked with * are required.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Full Name <span className="text-orange-500">*</span>
                      </label>
                      <input
                        required
                        name="name"
                        placeholder="Enter your full name"
                        className={inputClass}
                        value={form.name}
                        onChange={updateForm}
                      />
                    </div>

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

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Phone Number <span className="text-orange-500">*</span>
                      </label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        className={inputClass}
                        value={form.phone}
                        onChange={updateForm}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Department <span className="text-orange-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          name="department"
                          className={`${inputClass} appearance-none pr-10`}
                          value={form.department}
                          onChange={updateForm}
                        >
                          <option value="">Select department</option>
                          {departments.map((department) => (
                            <option key={department} value={department}>
                              {department}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={17}
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Position Applied For{" "}
                        <span className="text-orange-500">*</span>
                      </label>
                      <input
                        required
                        name="position"
                        placeholder="e.g. Sales Executive"
                        className={inputClass}
                        value={form.position}
                        onChange={updateForm}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Tell Us About Yourself
                      </label>
                      <textarea
                        name="description"
                        rows={4}
                        placeholder="Share your experience, skills, or anything else you'd like us to know..."
                        className={`${inputClass} resize-y`}
                        value={form.description}
                        onChange={updateForm}
                      />
                    </div>
                  </div>

                  {/* RESUME UPLOAD */}
                  <div>
                    <label className="mb-3 block text-sm font-semibold text-slate-700">
                      Upload Your Resume{" "}
                      <span className="text-orange-500">*</span>
                    </label>

                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragging(true);
                      }}
                      onDragLeave={() => setDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragging(false);
                        handleFile(e.dataTransfer.files?.[0]);
                      }}
                      onClick={() => fileInputRef.current?.click()}
                      className={`group cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all duration-300 sm:p-8 ${dragging
                        ? "border-orange-400 bg-orange-50"
                        : "border-slate-200 bg-slate-50 hover:border-[#162D97] hover:bg-blue-50/50"
                        }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => handleFile(e.target.files?.[0])}
                      />

                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-[#162D97] transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-100 group-hover:text-orange-600">
                        <UploadCloud size={27} />
                      </div>

                      {resume ? (
                        <>
                          <p className="mt-4 break-all text-sm font-semibold text-slate-800">
                            {resume.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {(resume.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="mt-4 text-sm font-semibold text-slate-700">
                            Drop your resume here or{" "}
                            <span className="text-[#162D97] underline">
                              browse files
                            </span>
                          </p>
                          <p className="mt-2 text-xs text-slate-400">
                            PDF, DOC or DOCX · Maximum 5 MB
                          </p>
                        </>
                      )}
                    </div>

                    {resume && (
                      <button
                        type="button"
                        onClick={() => {
                          setResume(null);
                          if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                          }
                        }}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-red-500 transition hover:text-red-700"
                      >
                        <X size={14} />
                        Remove file
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex w-full items-center justify-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    {loading ? "Submitting Application..." : "Submit Application"}
                    {!loading && (
                      <ArrowRight
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    )}
                  </button>

                  <p className="text-center text-xs leading-6 text-slate-400">
                    By submitting this form, you agree to share your
                    application details with Suneecy Lifecare for recruitment
                    purposes.
                  </p>
                </form>
              ) : (
                <div className="flex min-h-[600px] flex-col items-center justify-center px-4 py-16 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-50 text-green-600">
                    <CheckCircle2 size={52} />
                  </div>

                  <span className="mt-7 text-xs font-bold tracking-[0.2em] text-green-600">
                    APPLICATION SUBMITTED
                  </span>

                  <h3 className="mt-4 text-3xl font-bold text-[#162D97]">
                    Thank You!
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
                    Your application has been submitted successfully.
                    Thank you for your interest in joining Suneecy Lifecare.
                  </p>

                  <div className="mt-8 rounded-2xl bg-green-50 px-6 py-4 text-sm font-medium text-green-700">
                    We appreciate your interest in our team.
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        department: "",
                        position: "",
                        description: "",
                      });
                      setResume(null);
                      if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                      }
                    }}
                    className="mt-8 text-sm font-semibold text-[#162D97] transition hover:text-orange-500"
                  >
                    Submit another application
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
