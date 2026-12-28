
'use client';

import React, { useState } from 'react';
import Link from 'next/link';

import {
    ChevronRight,
    BusinessCenter,
    MenuBook,
    WorkspacePremium,
    ArrowRight,
} from '@mui/icons-material';

import BreadcrumbBanner from '@/app/components/BreadcrumbBanner';

/* ==========================================
   MANAGEMENT EXAMINATION MENU
========================================== */

const exams = [
    {
        id: 'cat',
        name: 'CAT',
    },
    {
        id: 'mat',
        name: 'MAT',
    },
    {
        id: 'cmat',
        name: 'CMAT',
    },
    {
        id: 'kmat',
        name: 'KMAT',
    },
];

/* ==========================================
   MAIN MANAGEMENT EXAMS COMPONENT
========================================== */

export default function ManagementEntranceExams() {

    const [activeExam, setActiveExam] = useState('cat');

    return (

        <main className="min-h-screen bg-white">

            {/* BREADCRUMB */}

            <BreadcrumbBanner
                title="Management Entrance Exams"
                description="Explore management entrance examinations, eligibility requirements and admission opportunities for MBA and postgraduate management programmes."
            />

            {/* INTRODUCTION SECTION */}

            <section className="bg-[#F8F9FC] py-12 sm:py-16">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="w-full text-center">

                        <span className="inline-flex items-center gap-2 rounded-full bg-[#2E3281]/10 px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] text-[#2E3281]">

                            <BusinessCenter fontSize="small" />

                            Management Admissions

                        </span>

                        <h1 className="mt-5 text-3xl font-bold leading-tight text-[#17345B] sm:text-4xl md:text-5xl">
                            Management Entrance Examinations
                        </h1>

                        <p className="mx-auto mt-5 max-w-3xl text-[16px] leading-7 text-slate-600">
                            Planning to pursue an MBA or management
                            programme? Explore leading entrance examinations
                            in India, understand their admission requirements
                            and find the right pathway for your career goals.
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

                                <BusinessCenter fontSize="large" />

                                <div>

                                    <h3 className="text-base font-bold">
                                        Management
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

                        {activeExam === 'cat' && <CATContent />}

                        {activeExam === 'mat' && <MATContent />}

                        {activeExam === 'cmat' && <CMATContent />}

                        {activeExam === 'kmat' && <KMATContent />}

                    </div>

                </div>

            </section>

        </main>

    );

}


/* ==========================================
   CAT CONTENT
========================================== */

function CATContent() {

    const courses = [
        'MBA – Master of Business Administration',
        'PGDM – Post Graduate Diploma in Management',
        'Executive Management Programmes',
        'Postgraduate Management Specialisations',
    ];

    const eligibility = [
        {
            title: 'Educational Qualification',
            description:
                'Candidates should hold a recognised bachelor’s degree or an equivalent qualification from a recognised university.',
        },
        {
            title: 'Minimum Marks',
            description:
                'The general eligibility requirement is normally at least 50% aggregate marks for General, EWS and NC-OBC candidates and 45% for SC, ST and PwD candidates, subject to the official CAT notification.',
        },
        {
            title: 'Final-Year Students',
            description:
                'Students currently pursuing their final year of graduation may also apply, subject to the eligibility and documentation requirements.',
        },
        {
            title: 'Age Requirement',
            description:
                'CAT generally does not prescribe an upper age limit. Candidates must fulfil the academic and other admission requirements.',
        },
    ];

    return (

        <article className="space-y-8">

            {/* INTRODUCTION */}

            <div className="border-b border-gray-200 pb-6">

                <span className="mb-3 inline-block rounded-full bg-[#EEF0FC] px-4 py-1.5 text-xs font-bold text-[#2E3281]">
                    NATIONAL MANAGEMENT ENTRANCE
                </span>

                <h2 className="text-2xl font-bold text-[#17345B] md:text-3xl">
                    CAT – Common Admission Test
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                    If you are looking to build a career in business,
                    leadership or management, the Common Admission Test
                    (CAT) can be an important step towards your goal.
                    It is one of India's major management entrance
                    examinations and is widely recognised by leading
                    business schools.
                </p>

            </div>

            {/* ABOUT CAT */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    About CAT
                </h3>

                <p className="text-sm leading-8 text-gray-600 md:text-base">
                    The Common Admission Test (CAT) is a national-level
                    management entrance examination conducted by the
                    Indian Institutes of Management (IIMs) on a
                    rotational basis.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
                    CAT scores are used by IIMs and several other
                    participating management institutions as part
                    of their admission selection process. The
                    examination evaluates a candidate's aptitude
                    in quantitative ability, verbal ability,
                    reading comprehension, logical reasoning
                    and data interpretation.
                </p>

            </section>

            {/* COURSES */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    Programmes Available Through CAT
                </h3>

                <p className="mb-4 text-sm leading-7 text-gray-600">
                    CAT scores can be considered for admission
                    to various postgraduate management programmes,
                    depending on the admission policies of
                    individual institutions.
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
                    CAT Eligibility Criteria
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Before applying for CAT, candidates should
                    understand the academic requirements and
                    eligibility conditions. Checking these
                    details in advance makes the application
                    process easier.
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
                    CAT Examination Pattern
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    CAT assesses a candidate's ability to understand
                    information, solve problems and make logical
                    decisions. The examination is divided into
                    three main sections.
                </p>

                <div className="grid gap-3 sm:grid-cols-3">

                    {[
                        {
                            name: 'VARC',
                            description: 'Verbal Ability and Reading Comprehension',
                        },
                        {
                            name: 'DILR',
                            description: 'Data Interpretation and Logical Reasoning',
                        },
                        {
                            name: 'QA',
                            description: 'Quantitative Ability',
                        },
                    ].map((subject) => (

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

                <p className="mt-4 text-xs leading-6 text-gray-500">
                    The examination structure, duration, number
                    of questions and marking scheme may change.
                    Refer to the latest official CAT notification.
                </p>

            </section>

            {/* ADMISSION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    CAT Admission and Selection Process
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    After the CAT results are announced, candidates
                    can apply to eligible management institutions
                    according to their admission requirements.
                    IIMs and other business schools may shortlist
                    applicants based on CAT scores, academic
                    performance, work experience and other
                    selection criteria.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    The selection process may include written
                    assessments, group discussions, personal
                    interviews and other evaluation methods.
                    Each institution follows its own admission
                    policy.
                </p>

            </section>

            {/* PREPARATION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    How to Prepare for CAT
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    CAT preparation becomes more effective when
                    students follow a structured study plan.
                    Begin by understanding the three examination
                    sections, identifying your strengths and
                    working consistently on weaker areas.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Regular reading, practising quantitative
                    problems, solving reasoning exercises and
                    taking mock examinations can help improve
                    accuracy and time management.
                </p>

            </section>

            <ExamCTA />

        </article>

    );

}


/* ==========================================
   MAT CONTENT
========================================== */

function MATContent() {

    const courses = [
        'MBA – Master of Business Administration',
        'PGDM – Post Graduate Diploma in Management',
        'Postgraduate Management Programmes',
        'Specialised Business Management Programmes',
    ];

    const eligibility = [
        {
            title: 'Educational Qualification',
            description:
                'Candidates should have completed a recognised bachelor’s degree from a recognised university or institution.',
        },
        {
            title: 'Final-Year Students',
            description:
                'Candidates appearing in the final year of their undergraduate programme may apply, subject to the applicable admission requirements.',
        },
        {
            title: 'Minimum Marks',
            description:
                'The minimum academic marks and admission conditions are determined by individual participating management institutions.',
        },
        {
            title: 'Age Requirement',
            description:
                'Candidates should check the applicable MAT and institution-specific admission conditions. MAT generally does not prescribe an upper age limit.',
        },
    ];

    return (

        <article className="space-y-8">

            {/* INTRODUCTION */}

            <div className="border-b border-gray-200 pb-6">

                <span className="mb-3 inline-block rounded-full bg-[#EEF0FC] px-4 py-1.5 text-xs font-bold text-[#2E3281]">
                    MANAGEMENT APTITUDE ENTRANCE
                </span>

                <h2 className="text-2xl font-bold text-[#17345B] md:text-3xl">
                    MAT – Management Aptitude Test
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                    The Management Aptitude Test (MAT) is a
                    popular entrance examination for graduates
                    who want to pursue an MBA or other postgraduate
                    management programmes. It provides candidates
                    with an opportunity to explore management
                    education at participating business schools
                    across India.
                </p>

            </div>

            {/* ABOUT MAT */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    About MAT
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    The Management Aptitude Test (MAT) is conducted
                    by the All India Management Association (AIMA).
                    It is designed to assess the aptitude and
                    analytical abilities of candidates seeking
                    admission to postgraduate management programmes.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    MAT is accepted by participating business
                    schools and management institutions. It
                    offers candidates an additional opportunity
                    to explore MBA and PGDM admissions based
                    on their examination performance and
                    the admission policies of individual colleges.
                </p>

            </section>

            {/* COURSES */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    Programmes Available Through MAT
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">

                    {courses.map((course, index) => (

                        <div
                            key={index}
                            className="flex items-start gap-3 rounded-lg border border-gray-200 bg-[#FAFBFD] p-4 transition-all duration-300 hover:border-[#BFC6E8] hover:bg-[#F4F5FC]"
                        >

                            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#EEF0FC] text-xs font-bold text-[#2E3281]">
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
                    MAT Eligibility Criteria
                </h3>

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

            {/* EXAM SECTIONS */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    MAT Examination Sections
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    MAT evaluates several skills that are important
                    for management studies, including reasoning,
                    communication, data interpretation and
                    general awareness.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">

                    {[
                        'Language Comprehension',
                        'Intelligence and Critical Reasoning',
                        'Mathematical Skills',
                        'Data Analysis and Sufficiency',
                        'Economic and Business Environment',
                    ].map((subject, index) => (

                        <div
                            key={subject}
                            className="flex items-center gap-3 rounded-lg bg-[#F1F3FB] p-4"
                        >

                            <MenuBook className="flex-shrink-0 text-[#2E3281]" />

                            <span className="text-sm font-medium text-gray-700">
                                {subject}
                            </span>

                        </div>

                    ))}

                </div>

            </section>

            {/* TEST MODES */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    MAT Examination Modes
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    MAT has offered different examination modes,
                    including computer-based and paper-based
                    formats. The available modes and examination
                    schedule depend on the current session
                    announced by AIMA.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Candidates should check the official MAT
                    website for current registration dates,
                    examination options, fees and instructions
                    before submitting an application.
                </p>

            </section>

            {/* ADMISSION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    MAT Admission Process
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    After receiving their MAT scores, candidates
                    can apply to participating management
                    institutions. Colleges may consider MAT
                    scores along with graduation marks,
                    interviews and other admission requirements.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Candidates should review the eligibility
                    and selection process of each institution
                    before applying, as admission policies
                    can differ between colleges.
                </p>

            </section>

            {/* PREPARATION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    How to Prepare for MAT
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    A balanced preparation strategy can help
                    candidates approach MAT with confidence.
                    Practise language comprehension, improve
                    reasoning skills, revise mathematical
                    concepts and stay updated with business
                    and economic developments.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Taking practice tests and reviewing incorrect
                    answers can help candidates improve their
                    accuracy and manage examination time
                    more effectively.
                </p>

            </section>

            <ExamCTA />

        </article>

    );

}


/* ==========================================
   CMAT CONTENT
========================================== */

function CMATContent() {

    const courses = [
        'MBA – Master of Business Administration',
        'PGDM – Post Graduate Diploma in Management',
        'Postgraduate Business Management Programmes',
        'Innovation and Entrepreneurship Programmes',
    ];

    const eligibility = [
        {
            title: 'Educational Qualification',
            description:
                'Candidates should possess a bachelor’s degree in any discipline from a recognised university or institution.',
        },
        {
            title: 'Final-Year Students',
            description:
                'Students appearing for their final-year undergraduate examination may apply, subject to the prescribed eligibility and documentation requirements.',
        },
        {
            title: 'Minimum Marks',
            description:
                'The CMAT examination does not generally prescribe a minimum graduation percentage for appearing. Individual institutions may have separate admission requirements.',
        },
        {
            title: 'Nationality',
            description:
                'Candidates must satisfy the eligibility and application conditions specified in the current NTA CMAT information bulletin.',
        },
    ];

    return (

        <article className="space-y-8">

            {/* INTRODUCTION */}

            <div className="border-b border-gray-200 pb-6">

                <span className="mb-3 inline-block rounded-full bg-[#EEF0FC] px-4 py-1.5 text-xs font-bold text-[#2E3281]">
                    NATIONAL MANAGEMENT ENTRANCE
                </span>

                <h2 className="text-2xl font-bold text-[#17345B] md:text-3xl">
                    CMAT – Common Management Admission Test
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                    The Common Management Admission Test (CMAT)
                    is an entrance examination for graduates
                    interested in pursuing postgraduate
                    management education. It provides another
                    opportunity to seek admission to participating
                    MBA and PGDM institutions across India.
                </p>

            </div>

            {/* ABOUT CMAT */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    About CMAT
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    CMAT is a national-level management entrance
                    examination conducted by the National Testing
                    Agency (NTA). It evaluates candidates across
                    different aptitude areas relevant to
                    management education.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    CMAT scores are accepted by participating
                    management institutions for their admission
                    processes. Candidates can use their results
                    to explore suitable business schools and
                    postgraduate management programmes.
                </p>

            </section>

            {/* COURSES */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    Programmes Available Through CMAT
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">

                    {courses.map((course, index) => (

                        <div
                            key={index}
                            className="flex items-start gap-3 rounded-lg border border-gray-200 bg-[#FAFBFD] p-4 transition-all duration-300 hover:border-[#BFC6E8] hover:bg-[#F4F5FC]"
                        >

                            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#EEF0FC] text-xs font-bold text-[#2E3281]">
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
                    CMAT Eligibility Criteria
                </h3>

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

            {/* EXAM SECTIONS */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    CMAT Examination Pattern
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    CMAT tests different skills required for
                    management education. Candidates should
                    prepare across the following subject areas.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">

                    {[
                        'Quantitative Techniques and Data Interpretation',
                        'Logical Reasoning',
                        'Language Comprehension',
                        'General Awareness',
                        'Innovation and Entrepreneurship',
                    ].map((subject) => (

                        <div
                            key={subject}
                            className="flex items-center gap-3 rounded-lg bg-[#F1F3FB] p-4"
                        >

                            <MenuBook className="flex-shrink-0 text-[#2E3281]" />

                            <span className="text-sm font-medium text-gray-700">
                                {subject}
                            </span>

                        </div>

                    ))}

                </div>

                <p className="mt-4 text-xs leading-6 text-gray-500">
                    Refer to the latest NTA CMAT information bulletin
                    for the current examination pattern, question
                    distribution and marking scheme.
                </p>

            </section>

            {/* ADMISSION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    CMAT Admission and Selection Process
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    After the CMAT results are declared,
                    candidates can apply to participating
                    management colleges. Each institution
                    follows its own admission procedure
                    and selection criteria.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Depending on the college, the selection
                    process may include entrance examination
                    scores, academic records, group discussions,
                    personal interviews and other assessments.
                </p>

            </section>

            {/* PREPARATION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    How to Prepare for CMAT
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    Start preparation by understanding each
                    section and creating a consistent study
                    schedule. Work on mathematical concepts,
                    logical reasoning, reading comprehension
                    and general awareness.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Regular mock tests, practice questions
                    and revision can help candidates understand
                    their progress and become more comfortable
                    with the examination format.
                </p>

            </section>

            <ExamCTA />

        </article>

    );

}


/* ==========================================
   KMAT CONTENT
========================================== */

function KMATContent() {

    const courses = [
        'MBA – Master of Business Administration',
        'PGDM – Post Graduate Diploma in Management',
        'MCA – Master of Computer Applications',
        'Other eligible postgraduate management programmes',
    ];

    const eligibility = [
        {
            title: 'Educational Qualification',
            description:
                'Candidates seeking MBA or PGDM admission should generally hold a recognised bachelor’s degree from a recognised university.',
        },
        {
            title: 'MCA Admission',
            description:
                'Candidates applying for MCA should satisfy the relevant undergraduate qualification and Mathematics requirements prescribed by the applicable admission rules.',
        },
        {
            title: 'Final-Year Students',
            description:
                'Candidates appearing for their final-year degree examinations may apply, subject to the current KMAT eligibility requirements.',
        },
        {
            title: 'Other Requirements',
            description:
                'Candidates must check the current notification for programme-specific eligibility, qualifying marks and documentation requirements.',
        },
    ];

    return (

        <article className="space-y-8">

            {/* INTRODUCTION */}

            <div className="border-b border-gray-200 pb-6">

                <span className="mb-3 inline-block rounded-full bg-[#EEF0FC] px-4 py-1.5 text-xs font-bold text-[#2E3281]">
                    KARNATAKA MANAGEMENT ENTRANCE
                </span>

                <h2 className="text-2xl font-bold text-[#17345B] md:text-3xl">
                    KMAT – Karnataka Management Aptitude Test
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                    For graduates planning to pursue an MBA or MCA
                    in Karnataka, KMAT is an entrance examination
                    worth exploring. It provides an opportunity
                    to seek admission to participating management
                    and computer application institutions in
                    the state.
                </p>

            </div>

            {/* ABOUT KMAT */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    About KMAT
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    The Karnataka Management Aptitude Test (KMAT)
                    is a management entrance examination organised
                    by the Karnataka Private Post Graduate Colleges
                    Association (KPPGCA).
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    The examination is intended for candidates
                    interested in postgraduate programmes such
                    as MBA, PGDM and MCA at participating
                    institutions. It gives students another
                    route to explore higher education and
                    professional development in Karnataka.
                </p>

            </section>

            {/* COURSES */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    Programmes Available Through KMAT
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">

                    {courses.map((course, index) => (

                        <div
                            key={index}
                            className="flex items-start gap-3 rounded-lg border border-gray-200 bg-[#FAFBFD] p-4 transition-all duration-300 hover:border-[#BFC6E8] hover:bg-[#F4F5FC]"
                        >

                            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#EEF0FC] text-xs font-bold text-[#2E3281]">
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
                    KMAT Eligibility Criteria
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Students should review the eligibility
                    requirements for their preferred programme
                    before applying. MBA and MCA programmes
                    may have different academic requirements.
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

            {/* EXAM SECTIONS */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    KMAT Examination Sections
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    KMAT assesses a candidate's aptitude and
                    readiness for postgraduate management
                    education. The examination generally
                    covers the following areas.
                </p>

                <div className="grid gap-3 sm:grid-cols-3">

                    {[
                        {
                            name: 'Verbal Ability',
                            description: 'English language and comprehension',
                        },
                        {
                            name: 'Logical Reasoning',
                            description: 'Analytical and reasoning skills',
                        },
                        {
                            name: 'Quantitative Ability',
                            description: 'Mathematics and numerical aptitude',
                        },
                    ].map((subject) => (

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

                <p className="mt-4 text-xs leading-6 text-gray-500">
                    Examination sections, question distribution
                    and marking scheme should be confirmed
                    from the latest official KMAT notification.
                </p>

            </section>

            {/* ADMISSION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    KMAT Counselling and Admission
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    After the examination results are announced,
                    candidates can explore admission opportunities
                    at participating colleges. Students should
                    check the admission process and application
                    requirements of their preferred institutions.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Selection may depend on KMAT scores,
                    graduation qualifications, institutional
                    admission policies and seat availability.
                    Candidates should also confirm whether
                    additional selection rounds or interviews
                    are required.
                </p>

            </section>

            {/* PREPARATION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    How to Prepare for KMAT
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    A regular preparation routine can help
                    candidates improve their performance.
                    Focus on English comprehension, numerical
                    problem-solving and logical reasoning.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Practising sample questions, improving
                    reading habits and taking timed mock
                    examinations can help candidates build
                    confidence before the examination.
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
                        Need Guidance for Management Admissions?
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-gray-600">
                        Get assistance in understanding management
                        entrance examinations, MBA colleges,
                        courses and admission procedures.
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
