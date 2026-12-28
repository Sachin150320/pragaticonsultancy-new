
'use client';

import React, { useState } from 'react';
import Link from 'next/link';

import {
    ChevronRight,
    MedicalServices,
    ArrowRight,
    School,
    AssignmentTurnedIn,
} from '@mui/icons-material';

import BreadcrumbBanner from '@/app/components/BreadcrumbBanner';

/* ==========================================
   PARAMEDICAL EXAMINATION MENU
========================================== */

const exams = [
    {
        id: 'kea-counselling',
        name: 'KEA Counselling',
    },
];

/* ==========================================
   MAIN PARAMEDICAL EXAMS COMPONENT
========================================== */

export default function ParamedicalEntranceExams() {

    const [activeExam, setActiveExam] = useState('kea-counselling');

    return (

        <main className="min-h-screen bg-white">

            {/* BREADCRUMB */}

            <BreadcrumbBanner
                title="Paramedical Entrance Exams"
                description="Explore paramedical admission procedures, eligibility requirements and counselling opportunities in Karnataka."
            />

            {/* INTRODUCTION SECTION */}

            <section className="bg-[#F8F9FC] py-12 sm:py-16">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="text-center">

                        <span className="inline-flex items-center gap-2 rounded-full bg-[#2E3281]/10 px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] text-[#2E3281]">

                            <MedicalServices fontSize="small" />

                            Paramedical Admissions

                        </span>

                        <h1 className="mt-5 text-3xl font-bold leading-tight text-[#17345B] sm:text-4xl md:text-5xl">
                            Paramedical Admission and Counselling
                        </h1>

                        <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-600">
                            Start your journey towards a rewarding
                            healthcare career through paramedical
                            education. Explore admission procedures,
                            eligibility requirements, counselling
                            information and opportunities at
                            paramedical colleges in Karnataka.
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

                                <MedicalServices fontSize="large" />

                                <div>

                                    <h3 className="text-base font-bold">
                                        Paramedical
                                    </h3>

                                    <p className="mt-1 text-xs text-white/80">
                                        Admission and Counselling
                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* EXAMINATION BUTTON */}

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

                    {/* RIGHT SIDE CONTENT */}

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
            name: 'B.Sc. Medical Laboratory Technology',
            description:
                'This programme focuses on laboratory investigations, diagnostic testing, clinical sample analysis and the scientific techniques used in healthcare laboratories.',
        },
        {
            name: 'B.Sc. Operation Theatre Technology',
            description:
                'Students learn about operation theatre procedures, surgical equipment, sterilisation techniques and assisting healthcare teams during surgical procedures.',
        },
        {
            name: 'B.Sc. Anaesthesia Technology',
            description:
                'This course introduces students to anaesthesia equipment, patient monitoring, perioperative care and the technical support required during medical procedures.',
        },
        {
            name: 'B.Sc. Radiology and Imaging Technology',
            description:
                'Students develop knowledge of medical imaging techniques, diagnostic equipment, patient positioning and radiation safety.',
        },
        {
            name: 'B.Sc. Renal Dialysis Technology',
            description:
                'This programme focuses on dialysis procedures, renal care, dialysis equipment and supporting patients undergoing kidney-related treatment.',
        },
        {
            name: 'B.Sc. Cardiac Care Technology',
            description:
                'Students learn about cardiac monitoring, cardiovascular investigations, patient care and technical support in cardiac healthcare units.',
        },
        {
            name: 'B.Sc. Respiratory Care Technology',
            description:
                'This programme covers respiratory assessment, breathing support equipment, pulmonary care and assistance in respiratory healthcare services.',
        },
        {
            name: 'B.Sc. Emergency and Trauma Care Technology',
            description:
                'Students develop knowledge of emergency patient care, trauma support, basic life-saving procedures and emergency healthcare services.',
        },
    ];

    const eligibility = [
        {
            title: 'Educational Qualification',
            description:
                'Candidates should have completed the qualifying 10+2 or equivalent examination from a recognised board. Requirements depend on the selected paramedical programme.',
        },
        {
            title: 'Required Subjects',
            description:
                'For many B.Sc. paramedical programmes, candidates are expected to have studied Physics, Chemistry and Biology. Certain programmes may have additional or different subject requirements.',
        },
        {
            title: 'Minimum Marks',
            description:
                'Candidates must meet the minimum qualifying marks specified for their preferred programme, category and applicable admission authority.',
        },
        {
            title: 'Age Requirement',
            description:
                'Candidates should satisfy the minimum age and other admission conditions prescribed in the applicable course notification.',
        },
        {
            title: 'Karnataka Eligibility',
            description:
                'Candidates seeking Karnataka-specific eligibility or reservation benefits should fulfil the applicable study, domicile and documentation requirements.',
        },
        {
            title: 'Other Requirements',
            description:
                'Candidates must satisfy course-specific eligibility, medical fitness and other conditions prescribed by the relevant institution and regulatory authority.',
        },
    ];

    const counsellingSteps = [
        {
            number: '01',
            title: 'Admission Notification',
            description:
                'Check the latest paramedical admission notification and identify the courses, eligibility conditions, participating colleges and application schedule.',
        },
        {
            number: '02',
            title: 'Online Registration',
            description:
                'Complete the application or registration process through the official portal specified by the competent admission authority.',
        },
        {
            number: '03',
            title: 'Document Verification',
            description:
                'Provide the required academic certificates, identity documents, eligibility records and other supporting documents.',
        },
        {
            number: '04',
            title: 'Merit List Preparation',
            description:
                'Eligible applications are considered according to the prescribed admission rules and applicable merit criteria.',
        },
        {
            number: '05',
            title: 'College Selection',
            description:
                'Explore available paramedical colleges and courses. Compare the institutions and select suitable options according to your preferences and eligibility.',
        },
        {
            number: '06',
            title: 'Seat Allotment',
            description:
                'Follow the applicable seat-allotment procedure and check the institution and course allotted to you.',
        },
        {
            number: '07',
            title: 'Admission Confirmation',
            description:
                'Complete the required admission formalities, submit the necessary documents and report to the allotted institution within the prescribed deadline.',
        },
    ];

    const documents = [
        'SSLC / Class 10 Marks Card',
        'PUC / Class 12 Marks Card',
        'Transfer Certificate',
        'Study Certificates, wherever applicable',
        'Aadhaar Card or valid identity proof',
        'Caste Certificate, if applicable',
        'Income Certificate, if applicable',
        'Domicile or eligibility documents, if required',
        'Recent passport-size photographs',
        'Other certificates mentioned in the official notification',
    ];

    const careerOptions = [
        'Medical Laboratories',
        'Multispeciality Hospitals',
        'Diagnostic Centres',
        'Operation Theatres',
        'Radiology and Imaging Departments',
        'Dialysis Centres',
        'Cardiac Care Units',
        'Emergency and Critical Care Departments',
    ];

    return (

        <article className="space-y-8">

            {/* INTRODUCTION */}

            <div className="border-b border-gray-200 pb-6">

                <span className="mb-3 inline-block rounded-full bg-[#EEF0FC] px-4 py-1.5 text-xs font-bold text-[#2E3281]">
                    KARNATAKA PARAMEDICAL ADMISSIONS
                </span>

                <h2 className="text-2xl font-bold text-[#17345B] md:text-3xl">
                    KEA Counselling – Paramedical Admissions
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                    Paramedical education plays an important role
                    in the healthcare sector. From diagnostic
                    laboratories and medical imaging to operation
                    theatres and emergency care, paramedical
                    professionals support doctors and other
                    healthcare teams in delivering effective
                    patient services.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
                    Students who have completed their higher
                    secondary education can explore a variety
                    of paramedical courses based on their
                    interests and academic qualifications.
                    Understanding the admission process,
                    eligibility requirements and available
                    institutions is an important first step.
                </p>

            </div>

            {/* ABOUT KEA */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    About KEA and Paramedical Admissions
                </h3>

                <p className="text-sm leading-8 text-gray-600 md:text-base">
                    The Karnataka Examinations Authority (KEA)
                    is responsible for conducting examinations
                    and admission-related activities for various
                    professional courses in Karnataka.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
                    Students interested in paramedical education
                    should check the admission authority specified
                    for their chosen programme. Depending on the
                    course and academic year, admission may be
                    conducted through KEA, a designated state
                    authority or the respective institution.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
                    Candidates should not assume that every
                    paramedical course is covered by the same
                    counselling process. Checking the latest
                    official notification helps students
                    understand the correct application,
                    verification and admission procedure.
                </p>

            </section>

            {/* COURSES */}

            <section>

                <h3 className="mb-4 text-xl font-bold text-[#17345B]">
                    Popular Paramedical Courses
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Paramedical education offers several
                    specialisations that prepare students
                    for different technical and clinical
                    responsibilities in the healthcare industry.
                    Some popular programmes include:
                </p>

                <div className="grid gap-4 sm:grid-cols-2">

                    {courses.map((course, index) => (

                        <div
                            key={index}
                            className="rounded-lg border border-gray-200 bg-[#FAFBFD] p-5 transition-all duration-300 hover:border-[#BFC6E8] hover:bg-[#F4F5FC]"
                        >

                            <div className="mb-3 flex items-center gap-3">

                                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#EEF0FC] text-[#2E3281]">

                                    <MedicalServices fontSize="small" />

                                </span>

                                <h4 className="text-sm font-bold leading-6 text-[#17345B]">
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
                    Paramedical Admission Eligibility Criteria
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Eligibility requirements vary depending on
                    the selected course and admission authority.
                    Students should carefully review the
                    requirements before applying for a
                    paramedical programme.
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

            {/* ADMISSION PROCESS */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    Paramedical Counselling and Admission Process
                </h3>

                <p className="mb-5 text-sm leading-8 text-gray-600">
                    The admission process may involve several
                    stages, depending on the programme and
                    competent admission authority. Understanding
                    each stage can help students complete
                    their applications without unnecessary
                    difficulties.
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
                    Documents Required for Paramedical Admission
                </h3>

                <p className="mb-4 text-sm leading-8 text-gray-600">
                    Students should keep their academic and
                    personal documents ready before starting
                    the admission process. The following
                    documents may be required depending
                    on the programme and admission category.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">

                    {documents.map((document) => (

                        <div
                            key={document}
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
                    The final document checklist should always
                    be confirmed through the current official
                    admission notification.
                </p>

            </section>

            {/* COLLEGE SELECTION */}

            <section>

                <h3 className="mb-3 text-xl font-bold text-[#17345B]">
                    How to Choose the Right Paramedical College
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    Choosing the right paramedical college is
                    an important decision for students planning
                    a career in healthcare. A good institution
                    should provide a balanced learning
                    environment with classroom education,
                    laboratory practice and clinical exposure.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Before selecting a college, students should
                    check its course approval, recognition,
                    practical training facilities, faculty,
                    hospital affiliations and overall
                    academic environment.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">

                    {[
                        'Recognition and course approval',
                        'Experienced teaching faculty',
                        'Well-equipped laboratories',
                        'Hospital training facilities',
                        'Clinical exposure and practical sessions',
                        'College infrastructure',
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
                    Career Opportunities After Paramedical Courses
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                    Paramedical qualifications can lead to
                    different career opportunities across
                    the healthcare industry. Graduates may
                    explore technical and support roles
                    according to their specialisation,
                    professional eligibility and applicable
                    registration requirements.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-600">
                    Depending on the programme completed,
                    students can explore employment opportunities
                    in hospitals, diagnostic centres,
                    laboratories, specialised healthcare
                    departments and other medical facilities.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">

                    {careerOptions.map((career) => (

                        <div
                            key={career}
                            className="flex items-center gap-3 rounded-lg bg-[#F1F3FB] p-4"
                        >

                            <School
                                fontSize="small"
                                className="flex-shrink-0 text-[#2E3281]"
                            />

                            <span className="text-sm font-medium text-gray-700">
                                {career}
                            </span>

                        </div>

                    ))}

                </div>

            </section>

            {/* IMPORTANT INFORMATION */}

            <section className="rounded-xl border border-[#D9DDF5] bg-[#F1F3FB] p-5 md:p-6">

                <h3 className="mb-3 text-lg font-bold text-[#17345B]">
                    Important Paramedical Admission Information
                </h3>

                <p className="text-sm leading-7 text-gray-600">
                    Admission procedures, eligibility requirements,
                    course availability, counselling schedules
                    and participating institutions may change
                    from one academic year to another. Students
                    should verify the latest notification from
                    KEA or the appropriate paramedical admission
                    authority before applying. They should also
                    confirm that the selected institution and
                    programme have the necessary recognition
                    and approvals.
                </p>

            </section>

            {/* CONTACT CTA */}

            <ParamedicalCTA />

        </article>

    );

}


/* ==========================================
   COMMON CONTACT SECTION
========================================== */

function ParamedicalCTA() {

    return (

        <div className="rounded-xl bg-[#F0F2FB] p-6 md:p-8">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div>

                    <h3 className="text-lg font-bold text-[#17345B]">
                        Need Guidance for Paramedical Admissions?
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-gray-600">
                        Get assistance in exploring paramedical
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
