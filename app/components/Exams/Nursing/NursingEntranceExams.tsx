
'use client';

import React, { useState } from 'react';
import Link from 'next/link';

import {
    ChevronRight,
    LocalHospital,
    ArrowRight,
    School,
    AssignmentTurnedIn,
} from '@mui/icons-material';

import BreadcrumbBanner from '@/app/components/BreadcrumbBanner';

/* ==========================================
   NURSING EXAMINATION MENU
========================================== */

const exams = [
    {
        id: 'kea-counselling',
        name: 'KEA Counselling',
    },
];

/* ==========================================
   MAIN NURSING EXAMS COMPONENT
========================================== */

export default function NursingEntranceExams() {

    const [activeExam, setActiveExam] = useState('kea-counselling');

    return (

        <main className="min-h-screen bg-white">

            {/* BREADCRUMB */}

            <BreadcrumbBanner
                title="Nursing Entrance Exams"
                description="Explore nursing admission procedures, eligibility requirements and counselling opportunities in Karnataka."
            />

            {/* INTRODUCTION */}

            <section className="bg-[#F8F9FC] py-12 sm:py-16">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="text-center">

                        <span className="inline-flex items-center gap-2 rounded-full bg-[#2E3281]/10 px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] text-[#2E3281]">

                            <LocalHospital fontSize="small" />

                            Nursing Admissions

                        </span>

                        <h1 className="mt-5 text-3xl font-bold leading-tight text-[#17345B] sm:text-4xl md:text-5xl">
                            Nursing Admission and Counselling
                        </h1>

                        <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-600">
                            Build a rewarding career in healthcare through
                            professional nursing education. Understand
                            nursing admission procedures, eligibility
                            requirements, counselling and college selection
                            opportunities in Karnataka.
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

                                <LocalHospital fontSize="large" />

                                <div>

                                    <h3 className="text-base font-bold">
                                        Nursing
                                    </h3>

                                    <p className="mt-1 text-xs text-white/80">
                                        Admission and Counselling
                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* SIDEBAR BUTTON */}

                        <div className="p-2">

                            <p className="px-3 pb-3 pt-2 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                Select Admission Process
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
                                        className="text-[#2E3281]"
                                    />

                                </button>

                            ))}

                        </div>

                    </aside>

                    {/* RIGHT CONTENT */}

                    <div className="min-w-0">

                        {activeExam === 'kea-counselling' && (
                            <KEACounsellingContent />
                        )}

                    </div>

                </div>

            </section>

        </main>

    );

}


/* ==========================================
   KEA COUNSELLING CONTENT
========================================== */

function KEACounsellingContent() {

    const courses = [
        {
            name: 'B.Sc. Nursing',
            description:
                'An undergraduate nursing programme that prepares students for professional nursing practice, patient care and healthcare services.',
        },
        {
            name: 'Post Basic B.Sc. Nursing',
            description:
                'A degree programme designed for eligible diploma-qualified nursing professionals who wish to advance their nursing education.',
        },
        {
            name: 'M.Sc. Nursing',
            description:
                'A postgraduate programme that offers advanced nursing knowledge and opportunities for specialisation, education and leadership.',
        },
        {
            name: 'GNM Nursing',
            description:
                'A diploma-level nursing programme focused on foundational nursing education and clinical practice, with admission through the applicable state or institutional process.',
        },
    ];

    const eligibility = [
        {
            title: 'Educational Qualification',
            description:
                'For B.Sc. Nursing, candidates should generally have completed 10+2 or an equivalent examination with Physics, Chemistry, Biology and English, subject to the applicable nursing admission regulations.',
        },
        {
            title: 'Minimum Marks',
            description:
                'Candidates must satisfy the minimum aggregate marks prescribed for their category and the relevant nursing programme.',
        },
        {
            title: 'Age Requirement',
            description:
                'Candidates must meet the minimum age and other eligibility conditions prescribed for the relevant nursing programme and admission year.',
        },
        {
            title: 'Medical Fitness',
            description:
                'Candidates may be required to meet the medical fitness requirements specified by the relevant nursing authorities and institutions.',
        },
        {
            title: 'Karnataka Eligibility',
            description:
                'Candidates seeking Karnataka-specific eligibility or reservation benefits must satisfy the applicable domicile, study and documentation requirements.',
        },
    ];

    const counsellingSteps = [
        {
            number: '01',
            title: 'Admission Notification',
            description:
                'Check the official admission notification and understand the available nursing courses, eligibility requirements and application schedule.',
        },
        {
            number: '02',
            title: 'Online Registration',
            description:
                'Complete the application or registration process through the appropriate official admission portal, wherever applicable.',
        },
        {
            number: '03',
            title: 'Document Verification',
            description:
                'Submit the required academic certificates, identity documents, eligibility records and other supporting documents for verification.',
        },
        {
            number: '04',
            title: 'Merit and Eligibility Assessment',
            description:
                'Candidates are considered according to the applicable admission rules, qualifying examination marks and eligibility criteria.',
        },
        {
            number: '05',
            title: 'College and Course Selection',
            description:
                'Explore available nursing colleges and select suitable courses according to your preferences and eligibility.',
        },
        {
            number: '06',
            title: 'Seat Allotment and Admission',
            description:
                'Follow the applicable allotment process, complete the required admission formalities and report to the allotted institution within the prescribed period.',
        },
    ];

    const documents = [
        'SSLC / Class 10 Marks Card',
        'PUC / Class 12 Marks Card',
        'Transfer Certificate',
        'Study Certificates, wherever applicable',
        'Aadhaar Card or valid identity proof',
        'Caste and Income Certificate, if applicable',
        'Domicile or eligibility documents, if required',
        'Recent passport-size photographs',
        'Other certificates specified in the official notification',
    ];

    return (

        <article className="space-y-8">

            {/* INTRODUCTION */}

            <div className="border-b border-gray-200 pb-6">

                <span className="mb-3 inline-block rounded-full bg-[#EEF0FC] px-4 py-1.5 text-xs font-bold text-[#2E3281]">
                    KARNATAKA NURSING ADMISSIONS
                </span>

                <h2 className="text-2xl font-bold text-[#17345B] md:text-3xl">
                    KEA Counselling – Karnataka Nursing Admissions
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                    Nursing is a meaningful healthcare profession that
                    combines medical knowledge, practical skills and
                    compassionate patient care. Students who wish to
                    enter this field can explore different nursing
                    programmes offered by recognised institutions.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
                    In Karnataka, the Karnataka Examinations Authority
                    (KEA) conducts various professional course admission
                    and counselling processes. However, nursing admissions
                    may follow separate procedures depending on the
                    programme and the competent admission authority.
                    Students should check the applicable official
                    notification before applying.
                </p>

            </div>

            {/* ABOUT KEA */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    About KEA Counselling
                </h3>

                <p className="text-sm leading-8 text-gray-600 md:text-base">
                    The Karnataka Examinations Authority (KEA) is a
                    government body responsible for conducting
                    examinations, admissions and counselling for
                    various professional and educational programmes
                    in Karnataka.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
                    Through its admission-related activities, KEA
                    provides a structured process for eligible
                    candidates to apply for participating courses
                    and institutions. Depending on the course,
                    admission may involve online registration,
                    document verification, merit preparation,
                    option entry and seat allotment.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
                    It is important to understand that not every
                    nursing programme is necessarily admitted
                    through KEA. Candidates should identify
                    the relevant authority for their preferred
                    course before starting the application.
                </p>

            </section>

            {/* NURSING COURSES */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    Nursing Courses and Programmes
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Nursing education offers different academic
                    pathways for students at diploma, undergraduate
                    and postgraduate levels. The following are
                    some of the major nursing programmes to explore.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">

                    {courses.map((course, index) => (

                        <div
                            key={index}
                            className="rounded-lg border border-gray-200 bg-[#FAFBFD] p-5 transition-all duration-300 hover:border-[#BFC6E8] hover:bg-[#F4F5FC]"
                        >

                            <div className="mb-3 flex items-center gap-3">

                                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#EEF0FC] text-[#2E3281]">

                                    <School fontSize="small" />

                                </span>

                                <h4 className="text-sm font-bold text-[#17345B]">
                                    {course.name}
                                </h4>

                            </div>

                            <p className="text-sm leading-7 text-gray-600">
                                {course.description}
                            </p>

                        </div>

                    ))}

                </div>

            </section>

            {/* ELIGIBILITY */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    Nursing Admission Eligibility Criteria
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Eligibility conditions depend on the nursing
                    programme and the admission authority.
                    Students should review the course-specific
                    requirements before submitting their applications.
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

            {/* COUNSELLING PROCESS */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    Nursing Counselling and Admission Process
                </h3>

                <p className="mb-5 text-sm leading-8 text-gray-600">
                    The admission process generally involves several
                    stages. The exact procedure depends on the
                    programme and the authority responsible for
                    conducting admissions.
                </p>

                <div className="space-y-4">

                    {counsellingSteps.map((step) => (

                        <div
                            key={step.number}
                            className="flex gap-4 rounded-lg border border-gray-200 bg-white p-4 transition-all duration-300 hover:border-[#BFC6E8] hover:bg-[#FAFBFD]"
                        >

                            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#EEF0FC] text-sm font-bold text-[#2E3281]">

                                {step.number}

                            </div>

                            <div>

                                <h4 className="mb-2 text-sm font-bold text-[#17345B]">
                                    {step.title}
                                </h4>

                                <p className="text-sm leading-7 text-gray-600">
                                    {step.description}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            {/* DOCUMENTS */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    Documents Required for Nursing Admission
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Keeping the required documents ready can make
                    the nursing application and verification
                    process easier. Depending on the course
                    and admission category, candidates may
                    be asked to provide the following.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">

                    {documents.map((document, index) => (

                        <div
                            key={index}
                            className="flex items-start gap-3 rounded-lg bg-[#F1F3FB] p-4"
                        >

                            <AssignmentTurnedIn
                                fontSize="small"
                                className="mt-0.5 flex-shrink-0 text-[#2E3281]"
                            />

                            <span className="text-sm leading-6 text-gray-700">
                                {document}
                            </span>

                        </div>

                    ))}

                </div>

                <p className="mt-4 text-xs leading-6 text-gray-500">
                    This is a general document checklist. Refer to
                    the current admission notification for the
                    exact documents required.
                </p>

            </section>

            {/* COLLEGE SELECTION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    How to Choose the Right Nursing College
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    Selecting a nursing college is an important
                    decision because the quality of education
                    and clinical training plays a major role
                    in professional development.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Before choosing a college, students should
                    check its recognition and approval status,
                    hospital training facilities, faculty
                    qualifications, infrastructure, course
                    availability and academic environment.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">

                    {[
                        'College recognition and approval',
                        'Clinical training and hospital facilities',
                        'Qualified nursing faculty',
                        'Practical laboratory facilities',
                        'Hostel and student facilities',
                        'Course fees and admission conditions',
                    ].map((item) => (

                        <div
                            key={item}
                            className="flex items-center gap-3 rounded-lg border border-gray-200 p-4"
                        >

                            <ChevronRight className="flex-shrink-0 text-[#2E3281]" />

                            <span className="text-sm text-gray-700">
                                {item}
                            </span>

                        </div>

                    ))}

                </div>

            </section>

            {/* CAREER OPPORTUNITIES */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    Career Opportunities After Nursing
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    Nursing education can open doors to different
                    healthcare career opportunities. Depending
                    on the qualification, registration and
                    professional requirements, graduates may
                    explore roles in hospitals, clinics,
                    community health centres and other
                    healthcare organisations.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    With additional education and experience,
                    nursing professionals may also explore
                    opportunities in nursing education,
                    administration, specialised patient care,
                    research and healthcare management.
                </p>

            </section>

            {/* IMPORTANT GUIDANCE */}

            <section className="rounded-xl border border-[#D9DDF5] bg-[#F1F3FB] p-5 md:p-6">

                <h3 className="mb-3 text-lg font-bold text-[#17345B]">
                    Important Admission Information
                </h3>

                <p className="text-sm leading-7 text-gray-600">
                    Nursing admission rules, counselling procedures,
                    eligibility conditions and participating
                    institutions can vary by academic year and
                    programme. Students should verify the current
                    admission notification issued by KEA,
                    the Karnataka nursing admission authority
                    where applicable, and the relevant nursing
                    regulatory bodies before applying.
                </p>

            </section>

            {/* CONTACT CTA */}

            <NursingCTA />

        </article>

    );

}


/* ==========================================
   COMMON CONTACT SECTION
========================================== */

function NursingCTA() {

    return (

        <div className="rounded-xl bg-[#F0F2FB] p-6 md:p-8">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div>

                    <h3 className="text-lg font-bold text-[#17345B]">
                        Need Guidance for Nursing Admissions?
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-gray-600">
                        Get assistance in exploring nursing
                        courses, colleges, eligibility requirements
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
