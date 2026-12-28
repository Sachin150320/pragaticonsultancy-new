
'use client';

import React, { useState } from 'react';
import Link from 'next/link';

import {
    ChevronRight,
    School,
    MenuBook,
    WorkspacePremium,
    ArrowRight,
} from '@mui/icons-material';

import BreadcrumbBanner from '@/app/components/BreadcrumbBanner';

/* ==========================================
   EXAMINATION MENU
========================================== */

const exams = [
    {
        id: 'neet-ug',
        name: 'NEET UG',
    },
    {
        id: 'neet-pg',
        name: 'NEET PG',
    },
];

/* ==========================================
   MAIN MBBS EXAM COMPONENT
========================================== */

export default function MBBSEntranceExams() {

    const [activeExam, setActiveExam] = useState('neet-ug');

    return (

        <main className="min-h-screen bg-white">

            {/* BREADCRUMB */}
            <BreadcrumbBanner
                title="MBBS Entrance Exams"
                description="Explore medical entrance examinations, eligibility requirements and admission pathways for undergraduate and postgraduate medical education."
            />

            {/* INTRO SECTION */}
            <section className="bg-[#F8F9FC] py-12 sm:py-16">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="w-full text-center">

                        <span className="inline-flex items-center gap-2 rounded-full bg-[#2E3281]/10 px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] text-[#2E3281]">

                            <School fontSize="small" />

                            Medical Admissions

                        </span>

                        <h1 className="mt-5 text-3xl font-bold leading-tight text-[#2E3281] sm:text-4xl md:text-5xl">
                            MBBS Entrance Examinations
                        </h1>

                        <p className="mx-auto mt-5 max-w-3xl text-[16px] leading-7 text-slate-600">
                            Planning to pursue a career in medicine?
                            Understand the entrance examinations required
                            for undergraduate and postgraduate medical
                            education and take the next step towards
                            your medical career.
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

                                <School fontSize="large" />

                                <div>

                                    <h3 className="text-base font-bold">
                                        MBBS
                                    </h3>

                                    <p className="mt-1 text-xs text-white/70">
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

                        {activeExam === 'neet-ug' ? (

                            <NEETUGContent />

                        ) : (

                            <NEETPGContent />

                        )}

                    </div>

                </div>

            </section>

        </main>

    );

}


/* ==========================================
   NEET UG CONTENT
========================================== */

function NEETUGContent() {

    const courses = [
        'MBBS – Bachelor of Medicine and Bachelor of Surgery',
        'BDS – Bachelor of Dental Surgery',
        'BAMS – Bachelor of Ayurvedic Medicine and Surgery',
        'BHMS – Bachelor of Homoeopathic Medicine and Surgery',
        'BUMS – Bachelor of Unani Medicine and Surgery',
        'BSMS – Bachelor of Siddha Medicine and Surgery',
    ];

    const eligibility = [
        {
            title: 'Educational Qualification',
            description:
                'Students should have passed or be appearing in Class 12 or an equivalent qualifying examination with Physics, Chemistry, Biology/Biotechnology and English, as applicable.',
        },
        {
            title: 'Age Requirement',
            description:
                'Candidates must be at least 17 years old by 31 December of the admission year.',
        },
        {
            title: 'Required Subjects',
            description:
                'Physics, Chemistry, Biology or Biotechnology and English are important qualifying subjects.',
        },
        {
            title: 'Nationality',
            description:
                'Indian citizens, NRIs, OCIs, foreign nationals and other eligible categories may apply under the applicable rules.',
        },
    ];

    const subjects = [
        {
            name: 'Physics',
            questions: '45 Questions',
        },
        {
            name: 'Chemistry',
            questions: '45 Questions',
        },
        {
            name: 'Biology',
            questions: '90 Questions',
        },
    ];

    return (

        <article className="space-y-8">

            {/* INTRODUCTION */}
            <div className="border-b border-gray-200 pb-6">

                <span className="mb-3 inline-block rounded-full bg-[#EEF0FC] px-4 py-1.5 text-xs font-bold text-[#2E3281]">
                    UNDERGRADUATE MEDICAL ENTRANCE
                </span>

                <h2 className="text-2xl font-bold text-[#17345B] md:text-3xl">
                    NEET UG – National Eligibility cum Entrance Test
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                    Becoming a doctor is a dream for many students who
                    are passionate about healthcare and helping others.
                    NEET UG is the national-level entrance examination
                    for students seeking admission to undergraduate
                    medical courses in India.
                </p>

            </div>

            {/* ABOUT NEET UG */}
            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    About NEET UG
                </h3>

                <p className="text-sm leading-8 text-gray-600 md:text-base">
                    The National Eligibility cum Entrance Test for
                    Undergraduate courses, commonly known as NEET UG,
                    is conducted by the National Testing Agency (NTA).
                    It provides a common admission pathway for students
                    aspiring to study MBBS, BDS and other specified
                    undergraduate medical courses.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
                    Students who have completed or are appearing for
                    their qualifying Class 12 examination with the
                    required science subjects can explore the eligibility
                    criteria and prepare for the examination. Admission
                    is based on applicable eligibility requirements,
                    examination results, counselling and seat availability.
                </p>

            </section>

            {/* COURSES */}
            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    Courses Available Through NEET UG
                </h3>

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
                    NEET UG Eligibility Criteria
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Before applying for NEET UG, students should
                    understand the basic eligibility requirements.
                    Reviewing these conditions early can help students
                    prepare their academic documents and application
                    details without unnecessary confusion.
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

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    NEET UG Examination Pattern
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    NEET UG assesses a student's understanding of
                    Physics, Chemistry and Biology. Students should
                    build a strong foundation in these subjects and
                    practise questions regularly. The examination
                    pattern and marking scheme are announced by
                    the NTA for each examination year.
                </p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

                    {subjects.map((subject) => (

                        <div
                            key={subject.name}
                            className="rounded-lg bg-[#F1F3FB] p-5 text-center transition-all duration-300 hover:bg-[#E8EBFA]"
                        >

                            <MenuBook className="mx-auto mb-2 text-[#2E3281]" />

                            <h4 className="text-sm font-bold text-[#17345B]">
                                {subject.name}
                            </h4>

                            <p className="mt-2 text-xs text-gray-500">
                                {subject.questions}
                            </p>

                        </div>

                    ))}

                </div>

                <p className="mt-4 text-xs leading-6 text-gray-500">
                    The question distribution shown is a general
                    reference. Check the official NTA information
                    bulletin for the applicable examination year's
                    question pattern and marking scheme.
                </p>

            </section>

            {/* COUNSELLING */}
            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    NEET UG Counselling and MBBS Admission
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    Qualifying NEET UG is the first important step
                    towards securing a medical seat. After the results
                    are announced, eligible candidates can participate
                    in the relevant counselling process. Seat allotment
                    depends on factors such as NEET rank, category,
                    college preferences, available seats and applicable
                    admission rules.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    For Karnataka medical admissions, students should
                    follow the applicable Karnataka Examinations
                    Authority (KEA) counselling notifications. The
                    Medical Counselling Committee (MCC) conducts
                    counselling for the categories of seats assigned
                    to it under the national counselling framework.
                </p>

            </section>

            {/* PREPARATION */}
            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    How to Prepare for NEET UG
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    A consistent study routine can make preparation
                    more manageable. Students should understand
                    concepts from their prescribed textbooks,
                    practise previous examination questions,
                    take mock tests and regularly review topics
                    that need more attention.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Planning a realistic timetable for Physics,
                    Chemistry and Biology helps students maintain
                    a balanced approach. Regular revision and
                    practice can also improve confidence before
                    the examination.
                </p>

            </section>

            <ExamCTA />

        </article>

    );

}


/* ==========================================
   NEET PG CONTENT
========================================== */

function NEETPGContent() {

    const courses = [
        'MD – Doctor of Medicine',
        'MS – Master of Surgery',
        'PG Diploma – Postgraduate Diploma',
    ];

    const eligibility = [
        {
            title: 'MBBS Qualification',
            description:
                'Candidates must possess a recognised MBBS degree or a provisional MBBS pass certificate, as applicable.',
        },
        {
            title: 'Medical Registration',
            description:
                'A provisional or permanent registration certificate issued by the relevant medical authority is required under the applicable rules.',
        },
        {
            title: 'Internship',
            description:
                'Candidates must complete the required compulsory rotating internship by the prescribed cut-off date.',
        },
        {
            title: 'Other Eligibility Requirements',
            description:
                'Candidates should satisfy the qualification and other conditions mentioned in the official examination notification.',
        },
    ];

    return (

        <article className="space-y-8">

            {/* INTRODUCTION */}
            <div className="border-b border-gray-200 pb-6">

                <span className="mb-3 inline-block rounded-full bg-[#EEF0FC] px-4 py-1.5 text-xs font-bold text-[#2E3281]">
                    POSTGRADUATE MEDICAL ENTRANCE
                </span>

                <h2 className="text-2xl font-bold text-[#17345B] md:text-3xl">
                    NEET PG – National Eligibility cum Entrance Test
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                    For medical graduates who wish to continue their
                    education and develop expertise in a specialised
                    area of medicine, postgraduate studies offer an
                    important next step. NEET PG is an entrance
                    examination pathway for eligible candidates
                    seeking admission to postgraduate medical
                    programmes.
                </p>

            </div>

            {/* ABOUT NEET PG */}
            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    About NEET PG
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    NEET PG is a national-level entrance examination
                    conducted by the National Board of Examinations
                    in Medical Sciences (NBEMS). It is used for
                    admission to eligible postgraduate medical
                    programmes in recognised medical institutions
                    across India, subject to applicable admission
                    regulations.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    The examination helps medical graduates take
                    the next step after completing their MBBS
                    degree and internship requirements. Candidates
                    can use their results to participate in the
                    relevant counselling process for postgraduate
                    medical seats.
                </p>

            </section>

            {/* COURSES */}
            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    Courses Available Through NEET PG
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">

                    {courses.map((course, index) => (

                        <div
                            key={index}
                            className="flex items-center gap-3 rounded-lg border border-gray-200 bg-[#FAFBFD] p-4 transition-all duration-300 hover:border-[#BFC6E8] hover:bg-[#F4F5FC]"
                        >

                            <WorkspacePremium className="flex-shrink-0 text-[#2E3281]" />

                            <span className="text-sm font-medium text-gray-700">
                                {course}
                            </span>

                        </div>

                    ))}

                </div>

            </section>

            {/* ELIGIBILITY */}
            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    NEET PG Eligibility Criteria
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Candidates planning to appear for NEET PG should
                    meet the eligibility conditions specified in the
                    official NBEMS information bulletin. Understanding
                    these requirements helps medical graduates prepare
                    for the application and admission process.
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
                    NEET PG Examination Pattern
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    NEET PG evaluates a candidate's medical knowledge
                    and understanding of subjects studied during the
                    MBBS programme. Questions cover pre-clinical,
                    para-clinical and clinical disciplines. The exact
                    examination format, duration, question distribution
                    and marking scheme should be checked in the latest
                    NBEMS notification.
                </p>

            </section>

            {/* COUNSELLING */}
            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    NEET PG Counselling and Admission
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    After the examination results are declared,
                    eligible candidates can participate in postgraduate
                    medical counselling. Seat allocation is influenced
                    by rank, category, speciality preferences,
                    institution choices and seat availability.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    MCC and the respective state counselling
                    authorities manage counselling for their
                    applicable categories of postgraduate medical
                    seats. Candidates should follow the official
                    notifications to understand registration,
                    choice filling, allotment and admission procedures.
                </p>

            </section>

            {/* PREPARATION */}
            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    How to Prepare for NEET PG
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    Preparing for NEET PG requires a structured
                    approach to the subjects studied during MBBS.
                    Candidates should revise important concepts,
                    practise examination-style questions and
                    identify areas where additional preparation
                    is required.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Regular revision, mock examinations and
                    consistent practice can help candidates
                    understand their progress and prepare
                    more confidently for the examination.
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
                        Need Guidance for Medical Admissions?
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-gray-600">
                        Get assistance in understanding entrance
                        examinations, college options and admission
                        procedures.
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
