
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  MapPin,
  Search,
  Stethoscope,
} from "lucide-react";

import BreadcrumbBanner from "@/app/components/BreadcrumbBanner";
import { paramedicalColleges } from "@/app/data/paramedicalColleges";

export default function ParamedicalCollegesPage() {
  const [search, setSearch] = useState("");

  const filteredColleges = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return paramedicalColleges;

    return paramedicalColleges.filter(
      (college) =>
        college.name.toLowerCase().includes(value) ||
        college.location.toLowerCase().includes(value) ||
        (college.course || "").toLowerCase().includes(value) ||
        (college.description || "").toLowerCase().includes(value)
    );
  }, [search]);

  return (
    <main className="min-h-screen bg-white">

      {/* BREADCRUMB */}
      <BreadcrumbBanner
        title="Top Paramedical Colleges in Karnataka"
        description="Explore Paramedical Colleges, Courses and Admission Opportunities"
      />

      {/* INTRO SECTION */}
      <section className="bg-[#f8f9fc] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="w-full text-center">

            <span className="inline-flex items-center gap-2 rounded-full bg-[#2E3281]/10 px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] text-[#2E3281]">
              <Stethoscope size={16} />
              Paramedical Admissions
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-[#2E3281] sm:text-4xl md:text-5xl">
              Find The Right Paramedical College
            </h1>

            <p className="mx-auto mt-5 max-w-3xl text-[16px] leading-7 text-slate-600">
              Explore paramedical colleges across Karnataka. Compare
              institutions, explore available courses and find suitable
              admission opportunities for your healthcare career.
            </p>

          </div>
        </div>
      </section>

      {/* COLLEGE FINDER */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* SEARCH BOX */}
          <div className="mb-8 rounded-2xl border border-slate-200 bg-[#f8f9fc] p-5 sm:p-6">

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#a71320]">
                  Paramedical Colleges
                </p>

                <h2 className="mt-1 text-2xl font-bold text-[#2E3281] sm:text-3xl">
                  Explore Paramedical Colleges
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Browse colleges and explore admission opportunities.
                </p>
              </div>

              <div className="relative w-full lg:max-w-sm">

                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search college or location..."
                  aria-label="Search paramedical colleges"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-[#2E3281] focus:ring-2 focus:ring-[#2E3281]/10"
                />

              </div>

            </div>
          </div>

          {/* RESULT COUNT */}
          <div className="mb-6 flex min-h-[24px] items-center justify-between">

            <p className="text-sm font-medium text-slate-500">
              {filteredColleges.length}{" "}
              {filteredColleges.length === 1 ? "college" : "colleges"} found
            </p>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="text-sm font-semibold text-[#a71320] transition hover:text-[#2E3281]"
              >
                Clear Search
              </button>
            )}

          </div>

          {/* COLLEGE CARDS */}
          {filteredColleges.length > 0 ? (

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

              {filteredColleges.map((college) => (

                <article
                  key={college.slug}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#2E3281]/30 hover:shadow-xl"
                >

                  {/* CAMPUS IMAGE */}
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100">

                    {college.image ? (
                      <img
                        src={college.image}
                        alt={`${college.name} campus`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-400">
                        <Stethoscope size={40} />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                    <span className="absolute right-3 top-3 rounded-full bg-[#a71320]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
                      Paramedical
                    </span>

                  </div>

                  {/* CARD CONTENT */}
                  <div className="relative flex flex-1 flex-col p-5">

                    {/* COLLEGE LOGO */}
                    <div className="relative -mt-11 mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border-4 border-white bg-white shadow-md">

                      {college.logo ? (
                        <img
                          src={college.logo}
                          alt={`${college.name} logo`}
                          className="h-11 w-11 object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <Stethoscope
                          size={28}
                          className="text-[#2E3281]"
                        />
                      )}

                    </div>

                    {/* COLLEGE NAME */}
                    <h3 className="text-lg font-bold leading-6 text-[#2E3281] transition-colors duration-300 group-hover:text-[#a71320]">
                      {college.name}
                    </h3>

                    {/* LOCATION */}
                    <div className="mt-3 flex items-start gap-2 text-sm text-slate-500">

                      <MapPin
                        size={16}
                        className="mt-0.5 shrink-0 text-[#a71320]"
                      />

                      <span>{college.location}</span>

                    </div>

                    {/* DESCRIPTION */}
                    <p className="mt-4 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
                      {college.description || "Explore college information and available admission opportunities."}
                    </p>

                    {/* BUTTONS */}
                    <div className="mt-6 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">

                      <Link
                        href={`/paramedicalcolleges/${college.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2E3281] px-3 py-2.5 text-xs font-bold text-white transition-all duration-300 hover:bg-[#a71320]"
                      >
                        View Details

                        <ArrowRight
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>

                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#a71320] bg-[#a71320]/5 px-3 py-2.5 text-xs font-bold text-[#a71320] transition-all duration-300 hover:bg-[#a71320] hover:text-white"
                      >
                        Enquiry
                        <GraduationCap size={14} />
                      </Link>

                    </div>

                  </div>

                </article>

              ))}

            </div>

          ) : (

            /* NO RESULTS */
            <div className="rounded-2xl border border-dashed border-slate-300 bg-[#f8f9fc] px-6 py-16 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2E3281]/10 text-[#2E3281]">
                <Search size={24} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#2E3281]">
                No Colleges Found
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                We could not find a college matching your search.
              </p>

              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-5 rounded-lg bg-[#2E3281] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a71320]"
              >
                Clear Search
              </button>

            </div>

          )}

        </div>
      </section>

      {/* PARAMEDICAL INFORMATION */}
      <section className="bg-[#f8f9fc] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="w-full text-center">

            <h2 className="text-2xl font-bold text-[#2E3281] sm:text-3xl">
              Paramedical Colleges
            </h2>

            <p className="mx-auto mt-5 max-w-5xl text-[16px] leading-7 text-slate-600">
              Paramedical education provides opportunities in medical
              laboratory technology, diagnostic imaging, operation theatre
              technology, dialysis technology and other allied healthcare
              specialisations. Explore the available institutions and
              contact our admission consultants for guidance on suitable
              courses and admission procedures.
            </p>

          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#f8f9fc] py-14 sm:py-16">

        <div className="mx-auto max-w-5xl px-4 sm:px-6">

          <div className="relative overflow-hidden rounded-3xl bg-[#2E3281] px-6 py-12 text-center sm:px-10">

            <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-white/5" />

            <div className="absolute -bottom-24 -left-20 h-60 w-60 rounded-full bg-white/5" />

            <div className="relative">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white">
                <Stethoscope size={28} />
              </div>

              <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                Need Help Choosing Your Paramedical College?
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
                Get personalised guidance on paramedical courses,
                college options, admission procedures and counselling.
              </p>

              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#2E3281] transition-all hover:bg-[#a71320] hover:text-white"
              >
                Get Admission Guidance
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
