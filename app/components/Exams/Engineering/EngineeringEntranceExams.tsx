
'use client';

import React, { useState } from 'react';
import Link from 'next/link';

import {
    ChevronRight,
    Engineering,
    MenuBook,
    ArrowRight,
} from '@mui/icons-material';

import BreadcrumbBanner from '@/app/components/BreadcrumbBanner';

/* ==========================================
   ENGINEERING EXAMINATION MENU
========================================== */

const exams = [
    {
        id: 'kcet',
        name: 'KCET',
    },
    {
        id: 'jee-main',
        name: 'JEE Main',
    },
];

/* ==========================================
   MAIN ENGINEERING EXAMS COMPONENT
========================================== */

export default function EngineeringEntranceExams() {

    const [activeExam, setActiveExam] = useState('kcet');

    return (

        <main className="min-h-screen bg-white">

            {/* BREADCRUMB */}

            <BreadcrumbBanner
                title="Engineering Entrance Exams"
                description="Explore engineering entrance examinations, eligibility requirements and admission opportunities."
            />

            {/* INTRODUCTION SECTION */}

            <section className="bg-[#F8F9FC] py-12 sm:py-16">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="w-full text-center">

                        <span className="inline-flex items-center gap-2 rounded-full bg-[#2E3281]/10 px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] text-[#2E3281]">

                            <Engineering fontSize="small" />

                            Engineering Admissions

                        </span>

                        <h1 className="mt-5 text-3xl font-bold leading-tight text-[#17345B] sm:text-4xl md:text-5xl">
                            Engineering Entrance Examinations
                        </h1>

                        <p className="mx-auto mt-5 max-w-3xl text-[16px] leading-7 text-slate-600">
                            Planning to become an engineer? Explore the
                            major entrance examinations in India, understand
                            their eligibility requirements and discover
                            admission opportunities at engineering colleges.
                        </p>

                    </div>

                </div>

            </section>

            {/* MAIN CONTENT */}

            <section className="py-12 md:py-16">

                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[270px_1fr]">

                    {/* LEFT SIDEBAR */}

                    <aside className="h-fit overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                        {/* SIDEBAR HEADER */}

                        <div className="bg-[#2E3281] px-5 py-5 text-white">

                            <div className="flex items-center gap-3">

                                <Engineering fontSize="large" />

                                <div>

                                    <h3 className="text-base font-bold">
                                        Engineering
                                    </h3>

                                    <p className="mt-1 text-xs text-white/80">
                                        Entrance Examinations
                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* EXAM BUTTONS */}

                        <div className="p-2">

                            <p className="px-3 pb-3 pt-2 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                Select Examination
                            </p>

                            {exams.map((exam) => (

                                <button
                                    key={exam.id}
                                    type="button"
                                    onClick={() => setActiveExam(exam.id)}
                                    aria-pressed={activeExam === exam.id}
                                    className={`mb-1 flex w-full items-center justify-between rounded-lg px-4 py-4 text-left text-sm transition-all duration-300 ${
                                        activeExam === exam.id
                                            ? 'bg-[#EEF0FC] font-semibold text-[#2E3281]'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-[#2E3281]'
                                    }`}
                                >

                                    <span>
                                        {exam.name}
                                    </span>

                                    <ChevronRight
                                        fontSize="small"
                                        className={
                                            activeExam === exam.id
                                                ? 'text-[#2E3281]'
                                                : 'text-gray-400'
                                        }
                                    />

                                </button>

                            ))}

                        </div>

                    </aside>

                    {/* RIGHT SIDE CONTENT */}

                    <div className="min-w-0">

                        {activeExam === 'kcet' ? (

                            <KCETContent />

                        ) : (

                            <JEEMainContent />

                        )}

                    </div>

                </div>

            </section>

        </main>

    );

}


/* ==========================================
   KCET CONTENT
========================================== */

function KCETContent() {

    const courses = [
        'B.E. – Bachelor of Engineering',
        'B.Tech – Bachelor of Technology',
        'B.Arch – Bachelor of Architecture (through applicable NATA eligibility and admission process)',
        'B.Pharm – Bachelor of Pharmacy',
        'Pharm.D – Doctor of Pharmacy',
        'B.Sc. Agriculture and other eligible agricultural courses',
        'B.V.Sc. & A.H. – Veterinary Science and Animal Husbandry',
    ];

    const eligibility = [
        {
            title: 'Educational Qualification',
            description:
                'Candidates should have passed or be appearing for the qualifying 10+2 or equivalent examination with the required subjects, depending on the course they wish to pursue.',
        },
        {
            title: 'Required Subjects',
            description:
                'For engineering courses, Physics and Mathematics are important qualifying subjects, along with an eligible third subject and applicable language requirements.',
        },
        {
            title: 'Karnataka Eligibility',
            description:
                'Candidates seeking Karnataka reservation or eligibility benefits should satisfy the applicable domicile, study and other clauses specified by KEA.',
        },
        {
            title: 'Other Requirements',
            description:
                'Candidates must fulfil the course-specific eligibility, documentation and admission requirements mentioned in the official KCET notification.',
        },
    ];

    const subjects = [
        {
            name: 'Physics',
            description: 'Physics concepts and applications',
        },
        {
            name: 'Chemistry',
            description: 'Chemical principles and reactions',
        },
        {
            name: 'Mathematics',
            description: 'Mathematical concepts and problem solving',
        },
    ];

    return (

        <article className="space-y-8">

            {/* INTRODUCTION */}

            <div className="border-b border-gray-200 pb-6">

                <span className="mb-3 inline-block rounded-full bg-[#EEF0FC] px-4 py-1.5 text-xs font-bold text-[#2E3281]">
                    KARNATAKA ENGINEERING ENTRANCE
                </span>

                <h2 className="text-2xl font-bold text-[#17345B] md:text-3xl">
                    KCET – Karnataka Common Entrance Test
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                    For students in Karnataka who dream of studying
                    engineering, KCET is an important entrance
                    examination to understand. It provides an admission
                    pathway to various professional undergraduate
                    courses offered by participating institutions
                    across the state.
                </p>

            </div>

            {/* ABOUT KCET */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    About KCET
                </h3>

                <p className="text-sm leading-8 text-gray-600 md:text-base">
                    The Karnataka Common Entrance Test (KCET) is
                    conducted by the Karnataka Examinations Authority
                    (KEA). It is organised for admission to eligible
                    undergraduate professional courses in Karnataka,
                    including engineering and other specified courses.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
                    Every year, students preparing for their Class 12
                    examinations consider KCET as one of their important
                    admission opportunities. The examination evaluates
                    subject knowledge and helps determine eligibility
                    and merit for the applicable courses and counselling
                    process.
                </p>

            </section>

            {/* COURSES */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    Courses Available Through KCET
                </h3>

                <p className="mb-4 text-sm leading-7 text-gray-600">
                    KCET offers admission opportunities across different
                    professional education streams. Engineering aspirants
                    can explore the following courses, subject to the
                    applicable admission rules.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">

                    {courses.map((course, index) => (

                        <div
                            key={index}
                            className="flex items-start gap-3 rounded-lg border border-gray-200 bg-[#FAFBFD] p-4 transition-all duration-300 hover:border-[#BFC6E8] hover:bg-[#F4F5FC]"
                        >

                            <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#EEF0FC] text-xs font-bold text-[#2E3281]">
                                {index + 1}
                            </span>

                            <p className="text-sm leading-6 text-gray-700">
                                {course}
                            </p>

                        </div>

                    ))}

                </div>

            </section>

            {/* ELIGIBILITY */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    KCET Eligibility Criteria
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Before applying for KCET, students should carefully
                    review the eligibility conditions for their preferred
                    course. The requirements may differ between engineering,
                    pharmacy, agriculture and other professional programmes.
                </p>

                <div className="space-y-3">

                    {eligibility.map((item, index) => (

                        <div
                            key={index}
                            className="rounded-lg border border-gray-200 p-4 transition-all duration-300 hover:border-[#BFC6E8]"
                        >

                            <h4 className="mb-2 text-sm font-bold text-[#2E3281]">
                                {item.title}
                            </h4>

                            <p className="text-sm leading-7 text-gray-600">
                                {item.description}
                            </p>

                        </div>

                    ))}

                </div>

            </section>

            {/* EXAM SUBJECTS */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    KCET Examination Subjects
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Students applying for engineering courses should
                    prepare for the relevant Physics, Chemistry and
                    Mathematics papers. A clear understanding of
                    fundamental concepts and regular problem-solving
                    practice can make preparation more effective.
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                    {subjects.map((subject) => (

                        <div
                            key={subject.name}
                            className="rounded-lg bg-[#F1F3FB] p-5 text-center transition-all duration-300 hover:bg-[#E8EBFA]"
                        >

                            <MenuBook className="mx-auto mb-2 text-[#2E3281]" />

                            <h4 className="text-sm font-bold text-[#17345B]">
                                {subject.name}
                            </h4>

                            <p className="mt-2 text-xs leading-5 text-gray-500">
                                {subject.description}
                            </p>

                        </div>

                    ))}

                </div>

            </section>

            {/* EXAM PATTERN */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    KCET Examination Pattern
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    KCET generally includes separate subject papers
                    for Physics, Chemistry and Mathematics for
                    engineering aspirants. The examination is
                    conducted according to the schedule and
                    instructions announced by KEA.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Students should check the latest official
                    information bulletin for the number of questions,
                    examination duration, marks, syllabus and
                    applicable examination rules.
                </p>

            </section>

            {/* COUNSELLING */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    KCET Counselling and Engineering Admission
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    After the KCET results are announced, eligible
                    candidates can take part in the counselling
                    process conducted by KEA. Students are generally
                    required to complete document verification,
                    register their preferences and participate in
                    the seat-allotment process.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Engineering seat allotment depends on factors
                    such as merit rank, reservation category,
                    college preferences, course selection and
                    seat availability. Students should carefully
                    compare colleges and branches before entering
                    their options.
                </p>

            </section>

            {/* PREPARATION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    How to Prepare for KCET
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    A well-planned preparation strategy can help
                    students approach KCET with greater confidence.
                    Start by understanding the prescribed syllabus,
                    prepare a realistic timetable and give sufficient
                    attention to Physics, Chemistry and Mathematics.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Practising previous examination papers, revising
                    important formulas and taking mock tests can
                    help students identify areas that require
                    improvement. Consistency and regular revision
                    are important throughout the preparation period.
                </p>

            </section>

            <ExamCTA />

        </article>

    );

}


/* ==========================================
   JEE MAIN CONTENT
========================================== */

function JEEMainContent() {

    const courses = [
        'B.E. – Bachelor of Engineering',
        'B.Tech – Bachelor of Technology',
        'B.Arch – Bachelor of Architecture',
        'B.Planning – Bachelor of Planning',
    ];

    const eligibility = [
        {
            title: 'Educational Qualification',
            description:
                'Candidates should have passed Class 12 or an equivalent qualifying examination, or meet the applicable year-of-passing conditions specified by NTA.',
        },
        {
            title: 'Required Subjects',
            description:
                'For B.E. and B.Tech programmes, the qualifying examination must include the prescribed subjects, including Physics and Mathematics, along with the applicable additional subjects.',
        },
        {
            title: 'Age Criteria',
            description:
                'There is generally no age limit for appearing in JEE Main. However, candidates should check the admission requirements of their preferred institutions.',
        },
        {
            title: 'Previous Examination',
            description:
                'Candidates should verify the permitted Class 12 passing years and other eligibility conditions in the current JEE Main information bulletin.',
        },
    ];

    const papers = [
        {
            name: 'Paper 1',
            course: 'B.E. / B.Tech',
            description: 'Physics, Chemistry and Mathematics',
        },
        {
            name: 'Paper 2A',
            course: 'B.Arch',
            description: 'Mathematics, Aptitude and Drawing',
        },
        {
            name: 'Paper 2B',
            course: 'B.Planning',
            description: 'Mathematics, Aptitude and Planning',
        },
    ];

    return (

        <article className="space-y-8">

            {/* INTRODUCTION */}

            <div className="border-b border-gray-200 pb-6">

                <span className="mb-3 inline-block rounded-full bg-[#EEF0FC] px-4 py-1.5 text-xs font-bold text-[#2E3281]">
                    NATIONAL ENGINEERING ENTRANCE
                </span>

                <h2 className="text-2xl font-bold text-[#17345B] md:text-3xl">
                    JEE Main – Joint Entrance Examination Main
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                    If you are planning to study engineering at a
                    reputed institution in India, JEE Main is an
                    important examination to consider. It provides
                    an admission pathway to several engineering
                    institutions and also serves as the qualifying
                    examination for JEE Advanced.
                </p>

            </div>

            {/* ABOUT JEE MAIN */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    About JEE Main
                </h3>

                <p className="text-sm leading-8 text-gray-600 md:text-base">
                    Joint Entrance Examination Main (JEE Main) is
                    a national-level entrance examination conducted
                    by the National Testing Agency (NTA). It is
                    primarily used for admission to undergraduate
                    engineering programmes at participating
                    institutions, including National Institutes
                    of Technology (NITs), Indian Institutes of
                    Information Technology (IIITs) and other
                    centrally funded technical institutions.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
                    JEE Main also acts as the qualifying examination
                    for JEE Advanced, which is the entrance examination
                    for admission to the Indian Institutes of Technology
                    (IITs). Students interested in engineering can
                    therefore use JEE Main as an important part of
                    their higher education admission planning.
                </p>

            </section>

            {/* COURSES */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    Courses Available Through JEE Main
                </h3>

                <p className="mb-4 text-sm leading-7 text-gray-600">
                    JEE Main includes different examination papers
                    for students interested in engineering,
                    architecture and planning programmes.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">

                    {courses.map((course, index) => (

                        <div
                            key={index}
                            className="flex items-start gap-3 rounded-lg border border-gray-200 bg-[#FAFBFD] p-4 transition-all duration-300 hover:border-[#BFC6E8] hover:bg-[#F4F5FC]"
                        >

                            <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#EEF0FC] text-xs font-bold text-[#2E3281]">
                                {index + 1}
                            </span>

                            <p className="text-sm leading-6 text-gray-700">
                                {course}
                            </p>

                        </div>

                    ))}

                </div>

            </section>

            {/* EXAM PAPERS */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    JEE Main Examination Papers
                </h3>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    {papers.map((paper) => (

                        <div
                            key={paper.name}
                            className="rounded-lg border border-gray-200 bg-[#F1F3FB] p-5 transition-all duration-300 hover:border-[#BFC6E8]"
                        >

                            <span className="inline-block rounded-md bg-[#EEF0FC] px-3 py-1 text-xs font-bold text-[#2E3281]">
                                {paper.name}
                            </span>

                            <h4 className="mt-3 text-base font-bold text-[#17345B]">
                                {paper.course}
                            </h4>

                            <p className="mt-2 text-sm leading-6 text-gray-600">
                                {paper.description}
                            </p>

                        </div>

                    ))}

                </div>

            </section>

            {/* ELIGIBILITY */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    JEE Main Eligibility Criteria
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Before applying for JEE Main, candidates should
                    understand the eligibility requirements and
                    admission conditions. These may differ depending
                    on the programme and institution.
                </p>

                <div className="space-y-3">

                    {eligibility.map((item, index) => (

                        <div
                            key={index}
                            className="rounded-lg border border-gray-200 p-4 transition-all duration-300 hover:border-[#BFC6E8]"
                        >

                            <h4 className="mb-2 text-sm font-bold text-[#2E3281]">
                                {item.title}
                            </h4>

                            <p className="text-sm leading-7 text-gray-600">
                                {item.description}
                            </p>

                        </div>

                    ))}

                </div>

            </section>

            {/* EXAM PATTERN */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    JEE Main Examination Pattern
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    For Paper 1, which is intended for B.E. and B.Tech
                    admissions, the examination covers Physics,
                    Chemistry and Mathematics. The assessment includes
                    questions designed to evaluate conceptual
                    understanding, analytical thinking and
                    problem-solving skills.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Paper 2A and Paper 2B have separate structures
                    for architecture and planning aspirants.
                    Candidates should refer to the latest NTA
                    information bulletin for the exact number
                    of questions, examination duration and
                    marking scheme.
                </p>

            </section>

            {/* COUNSELLING */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    JEE Main Counselling and Engineering Admission
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    After the JEE Main results are announced,
                    eligible candidates can explore admission
                    opportunities through the respective
                    counselling authorities. JoSAA conducts
                    counselling for participating IITs, NITs,
                    IIITs and other institutions under its
                    admission framework.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Admission to participating institutions
                    depends on factors such as rank, category,
                    programme preferences, seat availability
                    and the eligibility conditions of the
                    respective institution.
                </p>

            </section>

            {/* PREPARATION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    How to Prepare for JEE Main
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    Effective JEE Main preparation begins with
                    a clear understanding of the Physics,
                    Chemistry and Mathematics syllabus.
                    Students should focus on building strong
                    concepts rather than relying only on
                    memorisation.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Practising previous examination papers,
                    solving mock tests and reviewing mistakes
                    regularly can help improve speed and accuracy.
                    A balanced study timetable and consistent
                    revision can make preparation more organised.
                </p>

            </section>

            {/* JEE ADVANCED */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    JEE Main and JEE Advanced
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    Students who wish to seek admission to IITs
                    must also understand the JEE Advanced admission
                    process. JEE Main is the qualifying stage,
                    while JEE Advanced is the separate examination
                    used for IIT admissions.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Only candidates meeting the applicable
                    JEE Advanced eligibility and qualification
                    requirements can proceed to that examination.
                    Students should check the official notifications
                    for the relevant examination year.
                </p>

            </section>

            <ExamCTA />

        </article>

    );

}


/* ==========================================
   COMMON CONTACT SECTION
========================================== */

function ExamCTA() {

    return (

        <div className="rounded-xl bg-[#F0F2FB] p-6 md:p-8">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div>

                    <h3 className="text-lg font-bold text-[#17345B]">
                        Need Guidance for Engineering Admissions?
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-gray-600">
                        Get assistance in understanding entrance
                        examinations, engineering colleges, courses
                        and admission procedures.
                    </p>

                </div>

                <Link
                    href="/contact"
                    className="flex w-fit flex-shrink-0 items-center gap-2 rounded-lg bg-[#2E3281] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20245F]"
                >

                    Contact Us

                    <ArrowRight fontSize="small" />

                </Link>

            </div>

        </div>

    );

}
