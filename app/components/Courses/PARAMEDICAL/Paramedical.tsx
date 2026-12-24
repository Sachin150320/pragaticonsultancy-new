"use client";

import Link from "next/link";
import {
    Activity,
    ArrowRight,
    CheckCircle2,
    Droplets,
    FlaskConical,
    HeartPulse,
    Microscope,
    ScanLine,
    Syringe,
    type LucideIcon,
} from "lucide-react";

import BreadcrumbBanner from "@/app/components/BreadcrumbBanner";

type ParamedicalCourse = {
    number: string;
    title: string;
    shortTitle: string;
    description: string;
    image: string;
    href: string;
    icon: LucideIcon;
};

const paramedicalCourses: ParamedicalCourse[] = [
    {
        number: "01",
        title: "Diploma Paramedical Courses",
        shortTitle: "Diploma Paramedical",
        description:
            "Diploma paramedical programs prepare students for technical and support roles in healthcare, with training in areas such as medical laboratory, imaging, operation theatre and dialysis technology. Students can explore admission opportunities based on the eligibility criteria of the respective institutions.",
        image: "/images/paramedical/0.png",
        href: "/paramedicalcolleges",
        icon: Microscope,
    },
    {
        number: "02",
        title: "B.Sc. Medical Laboratory Technology",
        shortTitle: "B.Sc. MLT",
        description:
            "This undergraduate program covers the collection and testing of clinical samples, laboratory equipment and quality practices that support accurate diagnosis.",
        image: "/images/paramedical/1.png",
        href: "/paramedicalcolleges",
        icon: FlaskConical,
    },
    {
        number: "03",
        title: "B.Sc. Medical Imaging Technology",
        shortTitle: "B.Sc. Imaging",
        description:
            "Students learn about diagnostic imaging methods such as X-ray, CT and MRI, along with patient positioning and radiation safety.",
        image: "/images/paramedical/2.png",
        href: "/paramedicalcolleges",
        icon: ScanLine,
    },
    {
        number: "04",
        title: "B.Sc. Operation Theatre Technology",
        shortTitle: "B.Sc. OT Technology",
        description:
            "This program focuses on preparing operation theatres, handling surgical equipment, maintaining sterile conditions and assisting the surgical team.",
        image: "/images/paramedical/3.png",
        href: "/paramedicalcolleges",
        icon: Activity,
    },
    {
        number: "05",
        title: "B.Sc. Anaesthesia Technology",
        shortTitle: "B.Sc. Anaesthesia",
        description:
            "Students learn to prepare anaesthesia equipment, assist anaesthesiologists and support patient monitoring before, during and after procedures.",
        image: "/images/paramedical/4.png",
        href: "/paramedicalcolleges",
        icon: Syringe,
    },
    {
        number: "06",
        title: "B.Sc. Renal Dialysis Technology",
        shortTitle: "B.Sc. Dialysis",
        description:
            "This program covers the operation of dialysis equipment, patient care during dialysis and infection control in renal care settings.",
        image: "/images/paramedical/5.png",
        href: "/paramedicalcolleges",
        icon: Droplets,
    },
    {
        number: "07",
        title: "B.Sc. Cardiac Care Technology",
        shortTitle: "B.Sc. Cardiac Care",
        description:
            "Students learn about ECG, cardiac monitoring and the technical support required in cardiac diagnostic and care units.",
        image: "/images/paramedical/6.png",
        href: "/paramedicalcolleges",
        icon: HeartPulse,
    },
];

export default function ParamedicalCourses() {
    const featuredCourse = paramedicalCourses[0];
    const FeaturedIcon = featuredCourse.icon;

    return (
        <>
            <BreadcrumbBanner
                title="Paramedical Courses"
                description="EXPLORE PARAMEDICAL COURSES AND ADMISSION OPPORTUNITIES"
            />

            <section className="relative overflow-hidden bg-slate-50 py-16 md:py-20 lg:py-24">
                <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#a71320]/5" />

                <div className="absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#2E3281]/5" />

                <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                    {/* Introduction */}
                    <div className="mb-12 w-full">
                        <h2 className="text-3xl font-bold leading-tight text-[#2E3281] sm:text-4xl md:text-5xl">
                            Build Your Future in Paramedical Sciences
                        </h2>

                        <p className="mt-6 text-[16px] leading-8 text-slate-600">
                            Paramedical professionals are an essential part of the
                            healthcare sector. They support doctors and nurses by
                            performing diagnostic tests, operating medical equipment,
                            assisting during procedures, and helping with patient care.
                            Students interested in a paramedical career can explore
                            different courses according to their educational
                            qualifications and professional goals.
                        </p>

                        <p className="mt-5 text-[16px] leading-8 text-slate-600">
                            Pragati Educational Consultancy provides admission guidance
                            to students seeking paramedical courses in reputed colleges
                            in Bangalore. Paramedical programs combine theoretical
                            education with practical training to help students develop
                            the knowledge and skills required for professional healthcare
                            practice. We guide students in exploring suitable courses,
                            colleges, eligibility requirements, and admission procedures
                            to help them take the next step towards their careers.
                        </p>
                    </div>

                    {/* Featured Paramedical Course */}
                    <div className="group relative mb-8 min-h-[520px] overflow-hidden rounded-[2rem] shadow-xl">
                        <img
                            src={featuredCourse.image}
                            alt={featuredCourse.title}
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-[#10162d]/70" />

                        <div className="absolute inset-0 bg-gradient-to-r from-[#10162d]/95 via-[#10162d]/70 to-transparent" />

                        <div className="relative flex min-h-[520px] items-end p-7 md:p-10 lg:p-14">
                            <div className="max-w-2xl">
                                <div className="mb-5 flex flex-wrap items-center gap-3">
                                    <span className="rounded-full bg-white/95 px-4 py-2 text-xs font-bold tracking-[1.5px] text-[#a71320]">
                                        FEATURED COURSE
                                    </span>

                                    <span className="text-5xl font-bold text-white/25">
                                        {featuredCourse.number}
                                    </span>
                                </div>

                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#a71320] text-white shadow-xl">
                                    <FeaturedIcon className="h-7 w-7" />
                                </div>

                                <h3 className="mt-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                                    {featuredCourse.title}
                                </h3>

                                <p className="mt-5 text-[16px] leading-8 text-white/75">
                                    {featuredCourse.description}
                                </p>

                                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                                        <CheckCircle2 className="h-5 w-5 shrink-0 text-red-300" />
                                        Paramedical Education
                                    </div>

                                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                                        <CheckCircle2 className="h-5 w-5 shrink-0 text-red-300" />
                                        College Guidance
                                    </div>

                                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                                        <CheckCircle2 className="h-5 w-5 shrink-0 text-red-300" />
                                        Admission Support
                                    </div>
                                </div>

                                <Link
                                    href={featuredCourse.href}
                                    className="group/link mt-8 inline-flex items-center gap-2 rounded-xl bg-[#a71320] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#8d101c] hover:shadow-xl"
                                >
                                    Explore {featuredCourse.shortTitle}

                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Paramedical Course Cards */}
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {paramedicalCourses.slice(1).map((course) => {
                            const Icon = course.icon;

                            return (
                                <Link
                                    key={course.title}
                                    href={course.href}
                                    className="group relative min-h-[370px] overflow-hidden rounded-[1.75rem] shadow-lg"
                                >
                                    <img
                                        src={course.image}
                                        alt={course.title}
                                        loading="lazy"
                                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-[#10162d]/45 transition-all duration-500 group-hover:bg-[#10162d]/70" />

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#10162d] via-[#10162d]/40 to-transparent" />

                                    <span className="absolute left-5 top-5 flex h-10 min-w-10 items-center justify-center rounded-full bg-white/95 px-3 text-xs font-bold text-[#a71320] shadow-lg">
                                        {course.number}
                                    </span>

                                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#a71320] text-white shadow-lg transition-all duration-300 group-hover:scale-110">
                                            <Icon className="h-6 w-6" />
                                        </div>

                                        <h3 className="mt-5 text-2xl font-bold leading-tight text-white">
                                            {course.title}
                                        </h3>

                                        <p className="mt-3 max-h-0 overflow-hidden text-sm leading-7 text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-48 group-hover:opacity-100">
                                            {course.description}
                                        </p>

                                        <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-5">
                                            <span className="text-sm font-bold text-white">
                                                Explore Course
                                            </span>

                                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#a71320]">
                                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Admission Guidance */}
                    <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
                        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                            <div className="max-w-3xl">
                                <h3 className="text-2xl font-bold text-[#2E3281] md:text-3xl">
                                    Need Guidance for Paramedical Admissions?
                                </h3>

                                <p className="mt-4 text-base leading-8 text-slate-600">
                                    Connect with Pragati Educational Consultancy for guidance
                                    on paramedical courses, college options, eligibility
                                    criteria, and the admission process in Bangalore.
                                </p>
                            </div>

                            <Link
                                href="/contact"
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#a71320] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#8d101c] hover:shadow-lg"
                            >
                                Contact Us
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}