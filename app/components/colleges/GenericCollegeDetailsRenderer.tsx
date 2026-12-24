"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import {
  DEFAULT_CAMPUS_IMAGE,
  PLACEHOLDER_LOGO,
  campusPhoto,
  type CollegeListItem,
} from "@/app/data/collegeShared";
import { PARAMEDICAL_ADMISSION } from "@/app/data/paramedicalColleges";

type Tab = "admission" | "courses" | "eligibility" | "placements" | "contact";

const TABS: { id: Tab; label: string; icon: typeof GraduationCap }[] = [
  { id: "admission", label: "Admission", icon: GraduationCap },
  { id: "courses", label: "Courses", icon: Building2 },
  { id: "eligibility", label: "Eligibility & Documents", icon: CheckCircle2 },
  { id: "placements", label: "Placements", icon: BriefcaseBusiness },
  { id: "contact", label: "Contact", icon: Phone },
];

const STEPS: [string, string, string][] = [
  ["01", "Choose Course", "Select the programme that matches your interests and career goals."],
  ["02", "Check Eligibility", "Verify your academic qualifications and the entrance requirements."],
  ["03", "Counselling", "Get guidance on the applicable admission and counselling route."],
  ["04", "Complete Admission", "Submit documents and complete the admission formalities."],
];

const ELIGIBILITY = [
  "Eligibility depends on the programme and the applicable admission authority.",
  "Candidates should confirm the latest requirements with the college before applying.",
  "Admission to Karnataka institutions may follow the applicable counselling process.",
];

const DOCUMENTS = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "Transfer Certificate",
  "Study Certificate",
  "Migration Certificate where applicable",
  "Income / Caste Certificate where applicable",
  "Aadhaar Card",
  "Passport-size photographs",
];

const OFFICE = {
  address:
    "#17, 1st Floor, Opp. F.M. Silks, 3rd Main, 3rd Cross, RMV II Stage, New BEL Road, Bangalore - 560 094",
  phone: "080 - 4851 8464",
  phoneHref: "tel:08048518464",
  email: "info@pragaticonsultancy.com",
};

export default function GenericCollegeDetailsRenderer({
  college,
  categoryLabel,
  listingHref,
}: {
  college: CollegeListItem;
  categoryLabel: string;
  listingHref: string;
}) {
  const [activeTab, setActiveTab] = useState<Tab>("admission");

  // Photos to try in order: -01, -02, -03, then the default building image
  const campusPhotos = [
    college.image || campusPhoto(college.slug, 1),
    campusPhoto(college.slug, 2),
    campusPhoto(college.slug, 3),
    DEFAULT_CAMPUS_IMAGE,
  ];
  const [photoIndex, setPhotoIndex] = useState(0);
  const heroSrc = campusPhotos[Math.min(photoIndex, campusPhotos.length - 1)];

  const [logoBroken, setLogoBroken] = useState(false);
  const PARAMEDICAL_COURSE_LABELS: Record<string, string> = {
    DMLT: "Diploma in Medical Laboratory Technology (DMLT)",
    DMIT: "Diploma in Medical Imaging Technology (DMIT)",
    DHI: "Diploma in Health Inspector (DHI)",
    DMRT: "Diploma in Medical Records Technology (DMRT)",
    DOTAT: "Diploma in Operation Theatre and Anaesthesia Technology",
    DDT: "Diploma in Dialysis Technology (DDT)",
    DOT: "Diploma in Ophthalmic Technology",
    DDM: "Diploma in Dental Mechanics (DDM)",
    DDH: "Diploma in Dental Hygiene (DDH)",
  };
  const programmes = categoryLabel === "Paramedical"
    ? (college.courseCodes || []).map((code) => PARAMEDICAL_COURSE_LABELS[code]).filter(Boolean)
    : college.course.split(" / ").filter(Boolean);
  const eligibilityItems = categoryLabel === "Paramedical"
    ? [PARAMEDICAL_ADMISSION.eligibility, PARAMEDICAL_ADMISSION.duration, PARAMEDICAL_ADMISSION.age, PARAMEDICAL_ADMISSION.process]
    : ELIGIBILITY;

  const facts: [string, string][] = [
    ["Category", categoryLabel],
    ["Location", college.location],
    ["Type", college.type],
    ["Programmes", programmes.length ? programmes.join(", ") : "To be confirmed"],
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-800">
      {/* HERO */}
      <section className="relative w-full overflow-hidden bg-[#061321]">
        <div className="relative h-[360px] w-full sm:h-[440px] md:h-[540px] lg:h-[620px] xl:h-[680px]">
          <img
            src={heroSrc}
            alt={`${college.name} campus`}
            className="absolute inset-0 h-full w-full object-cover object-center"
            referrerPolicy="no-referrer"
            onError={() => setPhotoIndex((i) => Math.min(i + 1, campusPhotos.length - 1))}
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061321] via-[#061321]/55 to-transparent" />

          <div className="absolute left-0 right-0 top-0 z-10">
            <nav
              aria-label="Breadcrumb"
              className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-5 pt-6 text-xs font-medium text-white/90 sm:px-8 lg:px-10"
            >
              <Link href="/" className="hover:text-[#f2b5bd]">Home</Link>
              <span className="text-white/40">/</span>
              <Link href={listingHref} className="hover:text-[#f2b5bd]">{categoryLabel} Colleges</Link>
              <span className="text-white/40">/</span>
              <span aria-current="page" className="text-[#f2b5bd]">{college.name}</span>
            </nav>
          </div>

          <div className="absolute bottom-0 left-0 right-0 z-10">
            <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-8 sm:pb-14 md:pb-16 lg:px-10 lg:pb-20">
              <div className="max-w-5xl">
                <div className="mb-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] text-[#2E3281] shadow-lg">
                    <GraduationCap className="h-4 w-4" />
                    {categoryLabel} College
                  </span>
                </div>
                <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
                  {college.name}
                </h1>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-white/90">
                  <MapPin className="h-4 w-4 text-[#f2b5bd]" />
                  {college.location}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO CARD */}
      <section className="relative z-20 bg-[#f4f1e8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative -mt-10 sm:-mt-14">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.14)] sm:p-7 md:p-8">
              <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-lg sm:h-32 sm:w-32">
                    <img
                    src={logoBroken ? PLACEHOLDER_LOGO : college.logo || PLACEHOLDER_LOGO}
                      alt={`${college.name} logo`}
                      className="h-full w-full object-contain p-1"
                      onError={() => setLogoBroken(true)}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[2px] text-[#a71320]">
                      {categoryLabel} College
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold text-[#2E3281] sm:text-3xl">
                      {college.name}
                    </h2>
                    <p className="mt-3 flex items-center gap-1.5 text-sm text-slate-600">
                      <MapPin className="h-4 w-4 text-[#a71320]" />
                      {college.location}
                    </p>
                  </div>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[220px]">
                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#a71320] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#a71320]/20 transition hover:-translate-y-0.5 hover:bg-[#8e101c]"
                  >
                    Apply Now <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#2E3281] px-6 py-3 text-sm font-bold text-[#2E3281] transition hover:bg-[#2E3281] hover:text-white"
                  >
                    Get Admission Guidance
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK FACTS */}
      <section className="bg-[#eef2f8] py-8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([label, value], index) => (
              <div
                key={label}
                className={`p-5 ${index < facts.length - 1 ? "border-b border-slate-200 lg:border-b-0 lg:border-r" : ""}`}
              >
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p>
                <p className="mt-1 text-base font-extrabold leading-snug text-[#2E3281]">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STICKY TABS */}
      <section className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-3 sm:px-5 lg:px-10">
          <div className="flex overflow-x-auto scrollbar-hide">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-w-max items-center gap-2 border-b-4 px-4 py-4 text-sm font-bold transition-all duration-300 sm:px-5 ${
                    isActive
                      ? "border-[#a71320] bg-[#a71320] text-white"
                      : "border-transparent text-slate-500 hover:bg-[#2E3281] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* TAB CONTENT */}
      <section className="bg-[#f6f7fa]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:px-10">
          {activeTab === "admission" && (
            <div className="space-y-10">
              <div className="rounded-3xl bg-white p-7 shadow-sm sm:p-10">
                <p className="text-sm font-bold uppercase tracking-[2px] text-[#a71320]">Admission</p>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#2E3281] sm:text-4xl md:text-5xl">
                  {college.name}
                  <span className="block text-[#a71320]">Admission Guidance</span>
                </h2>
                <p className="mt-7 max-w-5xl text-[16px] leading-8 text-slate-600">{college.description}</p>
              </div>

              <div className="rounded-3xl bg-[#fffaf3] p-7 sm:p-10">
                <p className="text-sm font-bold uppercase tracking-[2px] text-[#a71320]">Admission Process</p>
                <h2 className="mt-3 text-3xl font-extrabold text-[#2E3281] sm:text-4xl">How Admission Works</h2>
                <div className="mt-8 grid gap-5 md:grid-cols-4">
                  {STEPS.map(([number, title, text]) => (
                    <div key={number} className="rounded-2xl border border-slate-200 bg-white p-6">
                      <span className="text-3xl font-extrabold text-[#a71320]">{number}</span>
                      <h3 className="mt-4 font-bold text-[#2E3281]">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "courses" && (
            <div className="space-y-10">
              <div>
                <p className="text-sm font-bold uppercase tracking-[2px] text-[#a71320]">Courses Offered</p>
                <h2 className="mt-3 text-3xl font-extrabold text-[#2E3281] sm:text-4xl md:text-5xl">
                  Available <span className="block text-[#a71320]">Programmes</span>
                </h2>
              </div>
              {programmes.length ? <div className="grid gap-5 md:grid-cols-2">
                {programmes.map((course, index) => (
                  <div key={course} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2E3281]/10 text-sm font-extrabold text-[#2E3281]">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <h3 className="mt-5 text-xl font-bold leading-snug text-[#2E3281]">{course}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      Course structure, intake and fee details will be confirmed with the college.
                    </p>
                  </div>
                ))}
              </div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-7 text-sm leading-7 text-slate-600">
                The individual course list for this college has not been confirmed in the supplied records. Please contact the institution to verify currently approved and available programmes.
              </div>}
              <div className="flex gap-3 rounded-xl border border-[#a71320]/10 bg-[#a71320]/5 p-5">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#a71320]" />
                <p className="text-sm leading-6 text-slate-600">
                  Fee details, hostel charges and other fees change every year. Contact us for the latest
                  verified information before you apply.
                </p>
              </div>
            </div>
          )}

          {activeTab === "eligibility" && (
            <div className="space-y-10">
              <div className="rounded-3xl bg-[#2E3281] p-7 text-white sm:p-10">
                <p className="text-sm font-bold uppercase tracking-[2px] text-[#f2b5bd]">Admission Eligibility</p>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl md:text-5xl">
                  Check Your <span className="block text-[#f2b5bd]">Eligibility</span>
                </h2>
              </div>
              <div className="grid gap-4">
                {eligibilityItems.map((item) => (
                  <div key={item} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#a71320]">
                      <CheckCircle2 className="h-4 w-4 text-white" />
                    </div>
                    <p className="text-sm leading-7 text-slate-600">{item}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-3xl bg-white p-7 shadow-sm sm:p-9">
                <p className="text-sm font-bold uppercase tracking-[2px] text-[#a71320]">Documents</p>
                <h2 className="mt-3 text-3xl font-extrabold text-[#2E3281] sm:text-4xl">Documents Required</h2>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {DOCUMENTS.map((doc) => (
                    <div key={doc} className="flex items-center gap-3 rounded-xl bg-[#f8f9fc] p-3.5">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#a71320]" />
                      <span className="text-sm font-medium text-slate-600">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "placements" && (
            <div className="space-y-10">
              <div className="rounded-3xl bg-[#2E3281] p-7 text-white sm:p-10">
                <p className="text-sm font-bold uppercase tracking-[2px] text-[#f2b5bd]">Placements</p>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl md:text-5xl">
                  Career & Placement <span className="block text-[#f2b5bd]">Opportunities</span>
                </h2>
              </div>
              <div className="rounded-3xl border border-[#a71320]/10 bg-[#a71320]/5 p-7 sm:p-9">
                <p className="text-sm leading-7 text-slate-600">
                  Placement records for this college will be added after they are verified with the institution.
                </p>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {[
                  { icon: BriefcaseBusiness, title: "Career Preparation", text: "Build the technical and professional skills needed for your chosen career." },
                  { icon: Users, title: "Industry Interaction", text: "Practical exposure helps you understand workplace expectations." },
                  { icon: GraduationCap, title: "Practical Training", text: "Hands-on learning alongside your academic programme." },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-2xl bg-white p-7 shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2E3281]/10">
                      <Icon className="h-6 w-6 text-[#2E3281]" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-[#2E3281]">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div className="grid gap-7 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl bg-white p-7 shadow-sm sm:p-9">
                <p className="text-sm font-bold uppercase tracking-[2px] text-[#a71320]">Our Services</p>
                <h2 className="mt-3 text-3xl font-extrabold text-[#2E3281] sm:text-4xl">How We Can Help</h2>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {[
                    "Course & Career Guidance",
                    "College Admission Counselling",
                    "Eligibility & Admission Guidance",
                    "Fee & Scholarship Guidance",
                    "Document Verification Assistance",
                    "Complete Admission Support",
                  ].map((service) => (
                    <div key={service} className="flex items-center gap-3 rounded-xl bg-[#f8f9fc] p-4">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#a71320]" />
                      <span className="text-sm font-semibold text-slate-600">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-[#a71320] p-7 text-white shadow-sm sm:p-9">
                <p className="text-sm font-bold uppercase tracking-[2px] text-white/70">Contact Information</p>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Visit Our Office</h2>
                <div className="mt-8 space-y-6">
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <p className="text-sm leading-7 text-white/90">{OFFICE.address}</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      <Phone className="h-5 w-5" />
                    </div>
                    <a href={OFFICE.phoneHref} className="text-sm font-bold hover:text-white/80">{OFFICE.phone}</a>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      <Mail className="h-5 w-5" />
                    </div>
                    <a href={`mailto:${OFFICE.email}`} className="text-sm font-bold hover:text-white/80">{OFFICE.email}</a>
                  </div>
                  {college.address && <div className="rounded-xl bg-white/10 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-white/60">College address from supplied directory</p>
                    <p className="mt-2 text-sm leading-6 text-white/90">{college.address}</p>
                  </div>}
                  {college.phone?.length ? <div className="rounded-xl bg-white/10 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-white/60">Listed college phone</p>
                    <div className="mt-2 flex flex-wrap gap-2">{college.phone.map((number) => <a key={number} href={`tel:${number.replace(/[^0-9+]/g, "")}`} className="text-sm font-bold underline underline-offset-4">{number}</a>)}</div>
                  </div> : <p className="text-sm leading-6 text-white/75">College contact details were not available in the supplied directory. Contact our counselling team for assistance.</p>}
                </div>
                <Link
                  href="/contact"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#a71320] transition hover:bg-slate-100"
                >
                  Contact Us <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#f7eef0] px-5 py-16 sm:px-8 md:py-20 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#a71320]">
          <div className="relative px-6 py-12 sm:px-10 md:px-14 md:py-16">
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-[2px] text-white/70">Start Your Admission Journey</p>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
                  Interested in {college.name}?
                </h2>
                <p className="mt-5 leading-7 text-white/80">
                  Get professional guidance on course selection, eligibility and the admission process.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#a71320] shadow-xl transition hover:-translate-y-0.5 hover:bg-slate-100">
                  Apply Now <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/60 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10">
                  Contact Counsellor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}