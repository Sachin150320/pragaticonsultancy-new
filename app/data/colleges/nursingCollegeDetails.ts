// Centralized college detail records. Existing page data has been retained without adding colleges.
export const nursingCollegeDetails = {
  "aakash-group-of-institutions": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/12.webp";

const collegeLogo = "/images/nursing-colleges/logo/12.webp";

const college = {
    "name": "Aakash Group of Institutions",
    "abbr": "AGI",
    "headline": "AGI Bengaluru",
    "titleLine1": "Aakash Group",
    "titleLine2": "of Institutions",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing & Pharmacy",
    "fieldLabel": "Nursing, Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing / B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An educational group offering professional and healthcare-related study opportunities.",
        "Aakash Group of Institutions is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing and B.Pharmacy programmes.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing and B.Pharmacy. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing and the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "2 programmes listed: B.Sc Nursing and B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Aakash Group of Institutions is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Aakash Group of Institutions: B.Sc Nursing and B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Aakash Group of Institutions have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing and B.Pharmacy at AGI."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Aakash Group of Institutions."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing and pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the AGI admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    },
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "acharya-bm-reddy-college-of-pharmacy": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/33.webp";

const collegeLogo = "/images/nursing-colleges/logo/33.webp";

const college = {
    "name": "Acharya & BM Reddy College of Pharmacy",
    "abbr": "ABMRCP",
    "headline": "ABMRCP Bengaluru",
    "titleLine1": "Acharya & BM",
    "titleLine2": "Reddy College of Pharmacy",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A pharmacy college focused on pharmaceutical education, laboratory learning and professional development.",
        "Acharya & BM Reddy College of Pharmacy is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Acharya & BM Reddy College of Pharmacy is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Acharya & BM Reddy College of Pharmacy: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Acharya & BM Reddy College of Pharmacy have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at ABMRCP."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Acharya & BM Reddy College of Pharmacy."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the ABMRCP admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "acharya-institute-of-health-sciences": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/19.webp";

const collegeLogo = "/images/nursing-colleges/logo/19.webp";

const college = {
    "name": "Acharya Institute of Health Sciences",
    "abbr": "AIHS",
    "headline": "AIHS Bengaluru",
    "titleLine1": "Acharya Institute",
    "titleLine2": "of Health Sciences",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An institution focused on healthcare education and preparation for professional healthcare careers.",
        "Acharya Institute of Health Sciences is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Acharya Institute of Health Sciences is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Acharya Institute of Health Sciences: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Acharya Institute of Health Sciences have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at AIHS."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Acharya Institute of Health Sciences."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the AIHS admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "aditya-group-of-institutions": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/37.webp";

const collegeLogo = "/images/nursing-colleges/logo/37.webp";

const college = {
    "name": "Aditya Group of Institutions",
    "abbr": "AGI",
    "headline": "AGI Bengaluru",
    "titleLine1": "Aditya Group",
    "titleLine2": "of Institutions",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An educational group offering professional education in selected academic and career-focused fields.",
        "Aditya Group of Institutions is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Aditya Group of Institutions is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Aditya Group of Institutions: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Aditya Group of Institutions have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at AGI."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Aditya Group of Institutions."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the AGI admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "dayananda-sagar-university": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/34.webp";

const collegeLogo = "/images/nursing-colleges/logo/34.webp";

const college = {
    "name": "Dayananda Sagar University",
    "abbr": "DSU",
    "headline": "DSU Bengaluru",
    "titleLine1": "Dayananda",
    "titleLine2": "Sagar University",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A university offering higher education and professional learning across selected academic disciplines.",
        "Dayananda Sagar University is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Dayananda Sagar University is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Dayananda Sagar University: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Dayananda Sagar University have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at DSU."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Dayananda Sagar University."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the DSU admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "dr-br-ambedkar-institute-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/3.webp";

const collegeLogo = "/images/nursing-colleges/logo/3.webp";

const college = {
    "name": "Dr. B R Ambedkar Institute of Nursing",
    "abbr": "BRAIN",
    "headline": "BRAIN Bengaluru",
    "titleLine1": "Dr. B R",
    "titleLine2": "Ambedkar Institute of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing / GNM"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An institution offering nursing education and foundational preparation for professional healthcare careers.",
        "Dr. B R Ambedkar Institute of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing and GNM programmes.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing and GNM. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "2 programmes listed: B.Sc Nursing and GNM. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Dr. B R Ambedkar Institute of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Dr. B R Ambedkar Institute of Nursing: B.Sc Nursing and GNM.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Dr. B R Ambedkar Institute of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing and GNM at BRAIN."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Dr. B R Ambedkar Institute of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the BRAIN admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    },
    {
        "title": "General Nursing & Midwifery (GNM)",
        "duration": "Typically 3½ Years (including internship)",
        "type": "GNM",
        "description": "A diploma programme in general nursing and midwifery covering nursing foundations, community health, midwifery and clinical practice in hospital settings."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "GNM",
        "course": "General Nursing & Midwifery (GNM)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For GNM, candidates should have passed 10+2 / PUC or an equivalent qualification with English; the accepted streams and minimum marks follow the current regulator and state norms.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "east-point-group-of-institutions": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/18.webp";

const collegeLogo = "/images/nursing-colleges/logo/18.webp";

const college = {
    "name": "East Point Group of Institutions",
    "abbr": "EPGI",
    "headline": "EPGI Bengaluru",
    "titleLine1": "East Point",
    "titleLine2": "Group of Institutions",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing & Pharmacy",
    "fieldLabel": "Nursing, Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing / B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An educational group offering professional and healthcare-related programs in Bengaluru.",
        "East Point Group of Institutions is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing and B.Pharmacy programmes.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing and B.Pharmacy. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing and the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "2 programmes listed: B.Sc Nursing and B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "East Point Group of Institutions is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for East Point Group of Institutions: B.Sc Nursing and B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for East Point Group of Institutions have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing and B.Pharmacy at EPGI."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with East Point Group of Institutions."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing and pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the EPGI admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    },
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "east-west-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/6.webp";

const collegeLogo = "/images/nursing-colleges/logo/6.webp";

const college = {
    "name": "East West College of Nursing",
    "abbr": "EWCN",
    "headline": "EWCN Bengaluru",
    "titleLine1": "East West",
    "titleLine2": "College of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing / GNM"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing education college focused on academic study and clinical preparation for nursing careers.",
        "East West College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing and GNM programmes.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing and GNM. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "2 programmes listed: B.Sc Nursing and GNM. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "East West College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for East West College of Nursing: B.Sc Nursing and GNM.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for East West College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing and GNM at EWCN."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with East West College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the EWCN admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    },
    {
        "title": "General Nursing & Midwifery (GNM)",
        "duration": "Typically 3½ Years (including internship)",
        "type": "GNM",
        "description": "A diploma programme in general nursing and midwifery covering nursing foundations, community health, midwifery and clinical practice in hospital settings."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "GNM",
        "course": "General Nursing & Midwifery (GNM)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For GNM, candidates should have passed 10+2 / PUC or an equivalent qualification with English; the accepted streams and minimum marks follow the current regulator and state norms.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "east-west-college-of-pharmacy": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/43.webp";

const collegeLogo = "/images/nursing-colleges/logo/43.webp";

const college = {
    "name": "East West College of Pharmacy",
    "abbr": "EWCP",
    "headline": "EWCP Bengaluru",
    "titleLine1": "East West",
    "titleLine2": "College of Pharmacy",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A pharmacy college providing academic and practical education in pharmaceutical sciences.",
        "East West College of Pharmacy is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "East West College of Pharmacy is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for East West College of Pharmacy: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for East West College of Pharmacy have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at EWCP."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with East West College of Pharmacy."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the EWCP admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "gautham-college-of-pharmacy": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/41.webp";

const collegeLogo = "/images/nursing-colleges/logo/41.webp";

const college = {
    "name": "Gautham College of Pharmacy",
    "abbr": "GCP",
    "headline": "GCP Bengaluru",
    "titleLine1": "Gautham College",
    "titleLine2": "of Pharmacy",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A pharmacy college offering academic education in pharmaceutical sciences and related professional areas.",
        "Gautham College of Pharmacy is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Gautham College of Pharmacy is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Gautham College of Pharmacy: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Gautham College of Pharmacy have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at GCP."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Gautham College of Pharmacy."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the GCP admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "goutham-college": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/30.webp";

const collegeLogo = "/images/nursing-colleges/logo/30.webp";

const college = {
    "name": "Goutham College",
    "abbr": "Goutham College",
    "headline": "Goutham College Bengaluru",
    "titleLine1": "Goutham",
    "titleLine2": "College",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "GNM"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An educational institution offering professional learning opportunities in healthcare-related fields.",
        "Goutham College is a private institution located in Bengaluru, Karnataka. It is listed here for its GNM programme.",
        "Programme details on this page are based on the institution's listing for GNM. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: GNM. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Goutham College is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Goutham College: GNM.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Goutham College have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for GNM at Goutham College."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Goutham College."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the Goutham College admission process."
};

const courses: Course[] = [
    {
        "title": "General Nursing & Midwifery (GNM)",
        "duration": "Typically 3½ Years (including internship)",
        "type": "GNM",
        "description": "A diploma programme in general nursing and midwifery covering nursing foundations, community health, midwifery and clinical practice in hospital settings."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "GNM",
        "course": "General Nursing & Midwifery (GNM)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For GNM, candidates should have passed 10+2 / PUC or an equivalent qualification with English; the accepted streams and minimum marks follow the current regulator and state norms.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "harsha-institutions": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/15.webp";

const collegeLogo = "/images/nursing-colleges/logo/15.webp";

const college = {
    "name": "Harsha Institutions",
    "abbr": "Harsha Institutions",
    "headline": "Harsha Institutions Bengaluru",
    "titleLine1": "Harsha",
    "titleLine2": "Institutions",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing & Pharmacy",
    "fieldLabel": "Nursing, Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing / B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An educational institution group offering professional courses, including healthcare-related programs.",
        "Harsha Institutions is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing and B.Pharmacy programmes.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing and B.Pharmacy. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing and the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "2 programmes listed: B.Sc Nursing and B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Harsha Institutions is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Harsha Institutions: B.Sc Nursing and B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Harsha Institutions have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing and B.Pharmacy at Harsha Institutions."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Harsha Institutions."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing and pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the Harsha Institutions admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    },
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "karnataka-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/4.webp";

const collegeLogo = "/images/nursing-colleges/logo/4.webp";

const college = {
    "name": "Karnataka College of Nursing",
    "abbr": "KCN",
    "headline": "KCN Bengaluru",
    "titleLine1": "Karnataka College",
    "titleLine2": "of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing / GNM"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing college providing nursing education and practical preparation for healthcare services.",
        "Karnataka College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing and GNM programmes.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing and GNM. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "2 programmes listed: B.Sc Nursing and GNM. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Karnataka College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Karnataka College of Nursing: B.Sc Nursing and GNM.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Karnataka College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing and GNM at KCN."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Karnataka College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the KCN admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    },
    {
        "title": "General Nursing & Midwifery (GNM)",
        "duration": "Typically 3½ Years (including internship)",
        "type": "GNM",
        "description": "A diploma programme in general nursing and midwifery covering nursing foundations, community health, midwifery and clinical practice in hospital settings."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "GNM",
        "course": "General Nursing & Midwifery (GNM)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For GNM, candidates should have passed 10+2 / PUC or an equivalent qualification with English; the accepted streams and minimum marks follow the current regulator and state norms.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "krupanidhi-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/22.webp";

const collegeLogo = "/images/nursing-colleges/logo/22.webp";

const college = {
    "name": "Krupanidhi College of Nursing",
    "abbr": "KCON",
    "headline": "KCON Bengaluru",
    "titleLine1": "Krupanidhi College",
    "titleLine2": "of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing / GNM"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing education institution offering professional learning in nursing and patient care.",
        "Krupanidhi College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing and GNM programmes.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing and GNM. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "2 programmes listed: B.Sc Nursing and GNM. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Krupanidhi College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Krupanidhi College of Nursing: B.Sc Nursing and GNM.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Krupanidhi College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing and GNM at KCON."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Krupanidhi College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the KCON admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    },
    {
        "title": "General Nursing & Midwifery (GNM)",
        "duration": "Typically 3½ Years (including internship)",
        "type": "GNM",
        "description": "A diploma programme in general nursing and midwifery covering nursing foundations, community health, midwifery and clinical practice in hospital settings."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "GNM",
        "course": "General Nursing & Midwifery (GNM)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For GNM, candidates should have passed 10+2 / PUC or an equivalent qualification with English; the accepted streams and minimum marks follow the current regulator and state norms.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "krupanidhi-group-of-institutions": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/31.webp";

const collegeLogo = "/images/nursing-colleges/logo/31.webp";

const college = {
    "name": "Krupanidhi Group of Institutions",
    "abbr": "KGI",
    "headline": "KGI Bengaluru",
    "titleLine1": "Krupanidhi Group",
    "titleLine2": "of Institutions",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "GNM"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An educational group offering professional programs and academic learning opportunities.",
        "Krupanidhi Group of Institutions is a private institution located in Bengaluru, Karnataka. It is listed here for its GNM programme.",
        "Programme details on this page are based on the institution's listing for GNM. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: GNM. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Krupanidhi Group of Institutions is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Krupanidhi Group of Institutions: GNM.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Krupanidhi Group of Institutions have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for GNM at KGI."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Krupanidhi Group of Institutions."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the KGI admission process."
};

const courses: Course[] = [
    {
        "title": "General Nursing & Midwifery (GNM)",
        "duration": "Typically 3½ Years (including internship)",
        "type": "GNM",
        "description": "A diploma programme in general nursing and midwifery covering nursing foundations, community health, midwifery and clinical practice in hospital settings."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "GNM",
        "course": "General Nursing & Midwifery (GNM)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For GNM, candidates should have passed 10+2 / PUC or an equivalent qualification with English; the accepted streams and minimum marks follow the current regulator and state norms.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "little-flower-group-of-institutions": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/27.webp";

const collegeLogo = "/images/nursing-colleges/logo/27.webp";

const college = {
    "name": "Little Flower Group of Institutions",
    "abbr": "LFGI",
    "headline": "LFGI Bengaluru",
    "titleLine1": "Little Flower",
    "titleLine2": "Group of Institutions",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An educational group offering professional learning opportunities, including healthcare-related education.",
        "Little Flower Group of Institutions is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Little Flower Group of Institutions is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Little Flower Group of Institutions: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Little Flower Group of Institutions have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at LFGI."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Little Flower Group of Institutions."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the LFGI admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "mallige-college-of-pharmacy": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/42.webp";

const collegeLogo = "/images/nursing-colleges/logo/42.webp";

const college = {
    "name": "Mallige College of Pharmacy",
    "abbr": "MCP",
    "headline": "MCP Bengaluru",
    "titleLine1": "Mallige College",
    "titleLine2": "of Pharmacy",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A pharmacy institution offering pharmaceutical education and professional learning.",
        "Mallige College of Pharmacy is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Mallige College of Pharmacy is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Mallige College of Pharmacy: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Mallige College of Pharmacy have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at MCP."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Mallige College of Pharmacy."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the MCP admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "manjunatha-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/14.webp";

const collegeLogo = "/images/nursing-colleges/logo/14.webp";

const college = {
    "name": "Manjunatha College of Nursing",
    "abbr": "MCN",
    "headline": "MCN Bengaluru",
    "titleLine1": "Manjunatha College",
    "titleLine2": "of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing education institution providing academic instruction and practical healthcare learning.",
        "Manjunatha College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Manjunatha College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Manjunatha College of Nursing: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Manjunatha College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at MCN."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Manjunatha College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the MCN admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "ms-ramaiah-university-of-applied-sciences": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/28.webp";

const collegeLogo = "/images/nursing-colleges/logo/28.webp";

const college = {
    "name": "M.S. Ramaiah University of Applied Sciences",
    "abbr": "MSRUAS",
    "headline": "MSRUAS Bengaluru",
    "titleLine1": "M.S. Ramaiah University",
    "titleLine2": "of Applied Sciences",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing & Pharmacy",
    "fieldLabel": "Nursing, Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "GNM / B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A university offering professional education across applied sciences and selected healthcare disciplines.",
        "M.S. Ramaiah University of Applied Sciences is a private institution located in Bengaluru, Karnataka. It is listed here for its GNM and B.Pharmacy programmes.",
        "Programme details on this page are based on the institution's listing for GNM and B.Pharmacy. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing and the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "2 programmes listed: GNM and B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "M.S. Ramaiah University of Applied Sciences is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for M.S. Ramaiah University of Applied Sciences: GNM and B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for M.S. Ramaiah University of Applied Sciences have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for GNM and B.Pharmacy at MSRUAS."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with M.S. Ramaiah University of Applied Sciences."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing and pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the MSRUAS admission process."
};

const courses: Course[] = [
    {
        "title": "General Nursing & Midwifery (GNM)",
        "duration": "Typically 3½ Years (including internship)",
        "type": "GNM",
        "description": "A diploma programme in general nursing and midwifery covering nursing foundations, community health, midwifery and clinical practice in hospital settings."
    },
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "GNM",
        "course": "General Nursing & Midwifery (GNM)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For GNM, candidates should have passed 10+2 / PUC or an equivalent qualification with English; the accepted streams and minimum marks follow the current regulator and state norms.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "mvj-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/21.webp";

const collegeLogo = "/images/nursing-colleges/logo/21.webp";

const college = {
    "name": "MVJ College of Nursing",
    "abbr": "MVJCON",
    "headline": "MVJCON Bengaluru",
    "titleLine1": "MVJ College",
    "titleLine2": "of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing college offering professional education and practical preparation for healthcare careers.",
        "MVJ College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "MVJ College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for MVJ College of Nursing: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for MVJ College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at MVJCON."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with MVJ College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the MVJCON admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "mvm-group-of-institutions": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/11.webp";

const collegeLogo = "/images/nursing-colleges/logo/11.webp";

const college = {
    "name": "MVM Group of Institutions",
    "abbr": "MVMGI",
    "headline": "MVMGI Bengaluru",
    "titleLine1": "MVM Group",
    "titleLine2": "of Institutions",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing & Pharmacy",
    "fieldLabel": "Nursing, Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing / GNM / B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A group of educational institutions offering professional courses in healthcare and related disciplines.",
        "MVM Group of Institutions is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing, GNM and B.Pharmacy programmes.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing, GNM and B.Pharmacy. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing and the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "3 programmes listed: B.Sc Nursing, GNM and B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "MVM Group of Institutions is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for MVM Group of Institutions: B.Sc Nursing, GNM and B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for MVM Group of Institutions have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing, GNM and B.Pharmacy at MVMGI."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with MVM Group of Institutions."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing and pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the MVMGI admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    },
    {
        "title": "General Nursing & Midwifery (GNM)",
        "duration": "Typically 3½ Years (including internship)",
        "type": "GNM",
        "description": "A diploma programme in general nursing and midwifery covering nursing foundations, community health, midwifery and clinical practice in hospital settings."
    },
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "GNM",
        "course": "General Nursing & Midwifery (GNM)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For GNM, candidates should have passed 10+2 / PUC or an equivalent qualification with English; the accepted streams and minimum marks follow the current regulator and state norms.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "nargund-college-of-pharmacy": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/45.webp";

const collegeLogo = "/images/nursing-colleges/logo/45.webp";

const college = {
    "name": "Nargund College of Pharmacy",
    "abbr": "NCP",
    "headline": "NCP Bengaluru",
    "titleLine1": "Nargund College",
    "titleLine2": "of Pharmacy",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A pharmacy college focused on pharmaceutical education and practical professional preparation.",
        "Nargund College of Pharmacy is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Nargund College of Pharmacy is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Nargund College of Pharmacy: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Nargund College of Pharmacy have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at NCP."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Nargund College of Pharmacy."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the NCP admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "oxbridge-group-of-institutions": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/39.webp";

const collegeLogo = "/images/nursing-colleges/logo/39.webp";

const college = {
    "name": "Oxbridge Group of Institutions",
    "abbr": "OGI",
    "headline": "OGI Bengaluru",
    "titleLine1": "Oxbridge Group",
    "titleLine2": "of Institutions",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An educational group offering professional courses and career-oriented learning opportunities.",
        "Oxbridge Group of Institutions is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Oxbridge Group of Institutions is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Oxbridge Group of Institutions: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Oxbridge Group of Institutions have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at OGI."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Oxbridge Group of Institutions."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the OGI admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "padmashree-group-of-institutions": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/29.webp";

const collegeLogo = "/images/nursing-colleges/logo/29.webp";

const college = {
    "name": "Padmashree Group of Institutions",
    "abbr": "PGI",
    "headline": "PGI Bengaluru",
    "titleLine1": "Padmashree Group",
    "titleLine2": "of Institutions",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "GNM"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An educational group offering professional courses and learning opportunities in selected disciplines.",
        "Padmashree Group of Institutions is a private institution located in Bengaluru, Karnataka. It is listed here for its GNM programme.",
        "Programme details on this page are based on the institution's listing for GNM. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: GNM. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Padmashree Group of Institutions is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Padmashree Group of Institutions: GNM.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Padmashree Group of Institutions have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for GNM at PGI."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Padmashree Group of Institutions."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the PGI admission process."
};

const courses: Course[] = [
    {
        "title": "General Nursing & Midwifery (GNM)",
        "duration": "Typically 3½ Years (including internship)",
        "type": "GNM",
        "description": "A diploma programme in general nursing and midwifery covering nursing foundations, community health, midwifery and clinical practice in hospital settings."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "GNM",
        "course": "General Nursing & Midwifery (GNM)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For GNM, candidates should have passed 10+2 / PUC or an equivalent qualification with English; the accepted streams and minimum marks follow the current regulator and state norms.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "pes-university": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/5.webp";

const collegeLogo = "/images/nursing-colleges/logo/5.webp";

const college = {
    "name": "PES University",
    "abbr": "PESU",
    "headline": "PESU Bengaluru",
    "titleLine1": "PES",
    "titleLine2": "University",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing & Pharmacy",
    "fieldLabel": "Nursing, Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing / B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A Bengaluru-based university offering professional education across selected academic and technical disciplines.",
        "PES University is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing and B.Pharmacy programmes.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing and B.Pharmacy. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing and the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "2 programmes listed: B.Sc Nursing and B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "PES University is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for PES University: B.Sc Nursing and B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for PES University have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing and B.Pharmacy at PESU."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with PES University."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing and pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the PESU admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    },
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "rajarajeswari-medical-college-and-hospital": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/9.webp";

const collegeLogo = "/images/nursing-colleges/logo/9.webp";

const college = {
    "name": "Rajarajeswari Medical College and Hospital",
    "abbr": "RRMCH",
    "headline": "RRMCH Bengaluru",
    "titleLine1": "Rajarajeswari Medical",
    "titleLine2": "College and Hospital",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A medical education and hospital institution supporting healthcare education and clinical exposure.",
        "Rajarajeswari Medical College and Hospital is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Rajarajeswari Medical College and Hospital is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Rajarajeswari Medical College and Hospital: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Rajarajeswari Medical College and Hospital have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at RRMCH."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Rajarajeswari Medical College and Hospital."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the RRMCH admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "ramaiah-institute-of-nursing-education-and-research": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/1.webp";

const collegeLogo = "/images/nursing-colleges/logo/1.webp";

const college = {
    "name": "Ramaiah Institute of Nursing Education and Research",
    "abbr": "RINER",
    "headline": "RINER Bengaluru",
    "titleLine1": "Ramaiah Institute of",
    "titleLine2": "Nursing Education and Research",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing education institution offering nursing studies and professional healthcare learning opportunities.",
        "Ramaiah Institute of Nursing Education and Research is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Ramaiah Institute of Nursing Education and Research is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Ramaiah Institute of Nursing Education and Research: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Ramaiah Institute of Nursing Education and Research have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at RINER."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Ramaiah Institute of Nursing Education and Research."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the RINER admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "rr-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/13.webp";

const collegeLogo = "/images/nursing-colleges/logo/13.webp";

const college = {
    "name": "RR College of Nursing",
    "abbr": "RRCN",
    "headline": "RRCN Bengaluru",
    "titleLine1": "RR College",
    "titleLine2": "of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing college focused on professional nursing education and healthcare skills development.",
        "RR College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "RR College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for RR College of Nursing: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for RR College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at RRCN."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with RR College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the RRCN admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "rr-college-of-pharmacy": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/38.webp";

const collegeLogo = "/images/nursing-colleges/logo/38.webp";

const college = {
    "name": "RR College of Pharmacy",
    "abbr": "RRCP",
    "headline": "RRCP Bengaluru",
    "titleLine1": "RR College",
    "titleLine2": "of Pharmacy",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A pharmacy college offering pharmaceutical studies and practical learning opportunities.",
        "RR College of Pharmacy is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "RR College of Pharmacy is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for RR College of Pharmacy: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for RR College of Pharmacy have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at RRCP."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with RR College of Pharmacy."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the RRCP admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "rv-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/2.webp";

const collegeLogo = "/images/nursing-colleges/logo/2.webp";

const college = {
    "name": "RV College of Nursing",
    "abbr": "RVCN",
    "headline": "RVCN Bengaluru",
    "titleLine1": "RV College",
    "titleLine2": "of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing college focused on nursing education, clinical learning and healthcare professional development.",
        "RV College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "RV College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for RV College of Nursing: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for RV College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at RVCN."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with RV College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the RVCN admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "sapthagiri-institute-of-medical-sciences": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/8.webp";

const collegeLogo = "/images/nursing-colleges/logo/8.webp";

const college = {
    "name": "Sapthagiri Institute of Medical Sciences and Research Centre",
    "abbr": "SIMSRC",
    "headline": "SIMSRC Bengaluru",
    "titleLine1": "Sapthagiri Institute of",
    "titleLine2": "Medical Sciences and Research Centre",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing / GNM"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A medical and healthcare institution associated with professional education and clinical learning.",
        "Sapthagiri Institute of Medical Sciences and Research Centre is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing and GNM programmes.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing and GNM. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "2 programmes listed: B.Sc Nursing and GNM. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Sapthagiri Institute of Medical Sciences and Research Centre is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Sapthagiri Institute of Medical Sciences and Research Centre: B.Sc Nursing and GNM.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Sapthagiri Institute of Medical Sciences and Research Centre have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing and GNM at SIMSRC."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Sapthagiri Institute of Medical Sciences and Research Centre."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the SIMSRC admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    },
    {
        "title": "General Nursing & Midwifery (GNM)",
        "duration": "Typically 3½ Years (including internship)",
        "type": "GNM",
        "description": "A diploma programme in general nursing and midwifery covering nursing foundations, community health, midwifery and clinical practice in hospital settings."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "GNM",
        "course": "General Nursing & Midwifery (GNM)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For GNM, candidates should have passed 10+2 / PUC or an equivalent qualification with English; the accepted streams and minimum marks follow the current regulator and state norms.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "sapthagiri-nps-university": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/17.webp";

const collegeLogo = "/images/nursing-colleges/logo/17.webp";

const college = {
    "name": "Sapthagiri NPS University",
    "abbr": "SNPSU",
    "headline": "SNPSU Bengaluru",
    "titleLine1": "Sapthagiri",
    "titleLine2": "NPS University",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A higher education institution offering academic programs and professional learning opportunities.",
        "Sapthagiri NPS University is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Sapthagiri NPS University is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Sapthagiri NPS University: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Sapthagiri NPS University have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at SNPSU."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Sapthagiri NPS University."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the SNPSU admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "sb-group-of-institutions": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/32.webp";

const collegeLogo = "/images/nursing-colleges/logo/32.webp";

const college = {
    "name": "SB Group of Institutions",
    "abbr": "SBGI",
    "headline": "SBGI Bengaluru",
    "titleLine1": "SB Group",
    "titleLine2": "of Institutions",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "GNM"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An educational institution group offering professional education and career-focused programs.",
        "SB Group of Institutions is a private institution located in Bengaluru, Karnataka. It is listed here for its GNM programme.",
        "Programme details on this page are based on the institution's listing for GNM. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: GNM. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "SB Group of Institutions is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for SB Group of Institutions: GNM.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for SB Group of Institutions have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for GNM at SBGI."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with SB Group of Institutions."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the SBGI admission process."
};

const courses: Course[] = [
    {
        "title": "General Nursing & Midwifery (GNM)",
        "duration": "Typically 3½ Years (including internship)",
        "type": "GNM",
        "description": "A diploma programme in general nursing and midwifery covering nursing foundations, community health, midwifery and clinical practice in hospital settings."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "GNM",
        "course": "General Nursing & Midwifery (GNM)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "For GNM, candidates should have passed 10+2 / PUC or an equivalent qualification with English; the accepted streams and minimum marks follow the current regulator and state norms.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "sjb-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/24.webp";

const collegeLogo = "/images/nursing-colleges/logo/24.webp";

const college = {
    "name": "SJB College of Nursing",
    "abbr": "SJBCN",
    "headline": "SJBCN Bengaluru",
    "titleLine1": "SJB College",
    "titleLine2": "of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing college providing academic and practical education for aspiring healthcare professionals.",
        "SJB College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "SJB College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for SJB College of Nursing: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for SJB College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at SJBCN."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with SJB College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the SJBCN admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "smt-nagarathnamma-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/20.webp";

const collegeLogo = "/images/nursing-colleges/logo/20.webp";

const college = {
    "name": "Smt. Nagarathnamma College of Nursing",
    "abbr": "SNCN",
    "headline": "SNCN Bengaluru",
    "titleLine1": "Smt. Nagarathnamma",
    "titleLine2": "College of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing college providing academic education and clinical preparation for nursing students.",
        "Smt. Nagarathnamma College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Smt. Nagarathnamma College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Smt. Nagarathnamma College of Nursing: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Smt. Nagarathnamma College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at SNCN."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Smt. Nagarathnamma College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the SNCN admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "spurthy-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/26.webp";

const collegeLogo = "/images/nursing-colleges/logo/26.webp";

const college = {
    "name": "Spurthy College of Nursing",
    "abbr": "SCN",
    "headline": "SCN Bengaluru",
    "titleLine1": "Spurthy College",
    "titleLine2": "of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An institution offering nursing education and professional preparation in healthcare services.",
        "Spurthy College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Spurthy College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Spurthy College of Nursing: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Spurthy College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at SCN."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Spurthy College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the SCN admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "spurthy-college-of-pharmacy": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/46.webp";

const collegeLogo = "/images/nursing-colleges/logo/46.webp";

const college = {
    "name": "Spurthy College of Pharmacy",
    "abbr": "SCP",
    "headline": "SCP Bengaluru",
    "titleLine1": "Spurthy College",
    "titleLine2": "of Pharmacy",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A pharmacy college providing professional education in pharmaceutical sciences and related subjects.",
        "Spurthy College of Pharmacy is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Spurthy College of Pharmacy is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Spurthy College of Pharmacy: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Spurthy College of Pharmacy have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at SCP."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Spurthy College of Pharmacy."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the SCP admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "sri-lakshmi-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/25.webp";

const collegeLogo = "/images/nursing-colleges/logo/25.webp";

const college = {
    "name": "Sri Lakshmi College of Nursing",
    "abbr": "SLCN",
    "headline": "SLCN Bengaluru",
    "titleLine1": "Sri Lakshmi",
    "titleLine2": "College of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing college focused on nursing education and professional healthcare development.",
        "Sri Lakshmi College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Sri Lakshmi College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Sri Lakshmi College of Nursing: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Sri Lakshmi College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at SLCN."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Sri Lakshmi College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the SLCN admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "t-john-college-of-pharmacy": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/36.webp";

const collegeLogo = "/images/nursing-colleges/logo/36.webp";

const college = {
    "name": "T. John College of Pharmacy",
    "abbr": "TJCP",
    "headline": "TJCP Bengaluru",
    "titleLine1": "T. John",
    "titleLine2": "College of Pharmacy",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A pharmacy college providing academic and practical learning in pharmaceutical sciences.",
        "T. John College of Pharmacy is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "T. John College of Pharmacy is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for T. John College of Pharmacy: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for T. John College of Pharmacy have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at TJCP."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with T. John College of Pharmacy."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the TJCP admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "the-oxford-college-of-nursing": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/7.webp";

const collegeLogo = "/images/nursing-colleges/logo/7.webp";

const college = {
    "name": "The Oxford College of Nursing",
    "abbr": "OCN",
    "headline": "OCN Bengaluru",
    "titleLine1": "The Oxford",
    "titleLine2": "College of Nursing",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A nursing college providing healthcare education and practical learning in nursing and patient care.",
        "The Oxford College of Nursing is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "The Oxford College of Nursing is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for The Oxford College of Nursing: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for The Oxford College of Nursing have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at OCN."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with The Oxford College of Nursing."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the OCN admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "the-oxford-college-of-pharmacy": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/35.webp";

const collegeLogo = "/images/nursing-colleges/logo/35.webp";

const college = {
    "name": "The Oxford College of Pharmacy",
    "abbr": "OCP",
    "headline": "OCP Bengaluru",
    "titleLine1": "The Oxford",
    "titleLine2": "College of Pharmacy",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A pharmacy institution offering pharmaceutical education and professional learning in drug sciences.",
        "The Oxford College of Pharmacy is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "The Oxford College of Pharmacy is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for The Oxford College of Pharmacy: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for The Oxford College of Pharmacy have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at OCP."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with The Oxford College of Pharmacy."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the OCP admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "vims-bangalore": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/10.webp";

const collegeLogo = "/images/nursing-colleges/logo/10.webp";

const college = {
    "name": "VIMS Bangalore",
    "abbr": "VIMS Bangalore",
    "headline": "VIMS Bangalore",
    "titleLine1": "VIMS",
    "titleLine2": "Bangalore",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A healthcare education institution offering learning opportunities in medical and allied healthcare fields.",
        "VIMS Bangalore is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "VIMS Bangalore is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for VIMS Bangalore: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for VIMS Bangalore have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at VIMS Bangalore."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with VIMS Bangalore."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the VIMS Bangalore admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "vivekananda-college-of-pharmacy": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/40.webp";

const collegeLogo = "/images/nursing-colleges/logo/40.webp";

const college = {
    "name": "Vivekananda College of Pharmacy",
    "abbr": "VCP",
    "headline": "VCP Bengaluru",
    "titleLine1": "Vivekananda College",
    "titleLine2": "of Pharmacy",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A pharmacy college focused on pharmaceutical education and professional skill development.",
        "Vivekananda College of Pharmacy is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Vivekananda College of Pharmacy is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Vivekananda College of Pharmacy: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Vivekananda College of Pharmacy have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at VCP."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Vivekananda College of Pharmacy."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the VCP admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "vydehi-institute-of-nursing-sciences": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/23.webp";

const collegeLogo = "/images/nursing-colleges/logo/23.webp";

const college = {
    "name": "Vydehi Institute of Nursing Sciences and Research Centre",
    "abbr": "VINSRC",
    "headline": "VINSRC Bengaluru",
    "titleLine1": "Vydehi Institute of",
    "titleLine2": "Nursing Sciences and Research Centre",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A healthcare education institution offering nursing studies and clinical learning opportunities.",
        "Vydehi Institute of Nursing Sciences and Research Centre is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Vydehi Institute of Nursing Sciences and Research Centre is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Vydehi Institute of Nursing Sciences and Research Centre: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Vydehi Institute of Nursing Sciences and Research Centre have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at VINSRC."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Vydehi Institute of Nursing Sciences and Research Centre."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the VINSRC admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "vydehi-institute-of-pharmacy": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/44.webp";

const collegeLogo = "/images/nursing-colleges/logo/44.webp";

const college = {
    "name": "Vydehi Institute of Pharmacy",
    "abbr": "VIP",
    "headline": "VIP Bengaluru",
    "titleLine1": "Vydehi Institute",
    "titleLine2": "of Pharmacy",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Pharmacy College",
    "fieldLabel": "Pharmacy & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Pharmacy"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An institution offering pharmacy education and professional learning in pharmaceutical sciences.",
        "Vydehi Institute of Pharmacy is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Pharmacy programme.",
        "Programme details on this page are based on the institution's listing for B.Pharmacy. Approval and recognition by the Pharmacy Council of India for pharmacy, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Pharmacy. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "Vydehi Institute of Pharmacy is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Vydehi Institute of Pharmacy: B.Pharmacy.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Vydehi Institute of Pharmacy have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Pharmacy at VIP."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with Vydehi Institute of Pharmacy."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "pharmacy courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the VIP admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "type": "B.Pharm",
        "description": "A four-year undergraduate pharmacy programme covering pharmaceutics, pharmaceutical chemistry, pharmacology, pharmacognosy and pharmacy practice, with laboratory training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Pharmacy",
        "course": "Bachelor of Pharmacy (B.Pharm)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Pharmacy, candidates should have passed 10+2 / PUC with Physics, Chemistry and Mathematics or Biology, with the minimum marks prescribed by the Pharmacy Council of India.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "vymak-group-of-institutions": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    code: string;
    course: string;
    fees: string[];
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/nursing-colleges/16.webp";

const collegeLogo = "/images/nursing-colleges/logo/16.webp";

const college = {
    "name": "VYMAK Group of Institutions",
    "abbr": "VYMAKGI",
    "headline": "VYMAKGI Bengaluru",
    "titleLine1": "VYMAK Group",
    "titleLine2": "of Institutions",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Nursing College",
    "fieldLabel": "Nursing & Healthcare",
    "affiliation": "Private Institution",
    "quickFacts": [
        [
            "Type",
            "Private"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "B.Sc Nursing"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An educational group offering professional education and training in selected disciplines.",
        "VYMAK Group of Institutions is a private institution located in Bengaluru, Karnataka. It is listed here for its B.Sc Nursing programme.",
        "Programme details on this page are based on the institution's listing for B.Sc Nursing. Approval and recognition by the Indian Nursing Council / Karnataka State Nursing Council for nursing, university affiliation, intake and seat availability should be confirmed with the institution.",
        "Details such as year of establishment, accreditation, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Healthcare Programs",
    "coursesHeading": "Healthcare Courses",
    "programmeCardText": "1 programme listed: B.Sc Nursing. Intake and seat availability should be confirmed with the institution.",
    "campusCardText": "VYMAK Group of Institutions is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and clinical training facilities.",
    "chooseStep": "Select the healthcare programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for KCET, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for VYMAK Group of Institutions: B.Sc Nursing.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for VYMAK Group of Institutions have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination, uniform and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "KCET / Merit-Based Admission",
            "text": "Admission routes differ by programme. B.Pharmacy admission in Karnataka is commonly through KCET / KEA counselling, while nursing programmes are usually filled on qualifying-exam merit, subject to current rules. Please confirm the route for B.Sc Nursing at VYMAKGI."
        },
        {
            "title": "Management & Institute Quota",
            "text": "Some seats may be filled through management or institution-level quotas under the applicable regulations. Please confirm availability and the process with VYMAK Group of Institutions."
        }
    ],
    "careerIntro": "Healthcare programmes build clinical and professional skills through hospital training, laboratory work, practical sessions and career preparation.",
    "careerCards": [
        {
            "title": "Clinical & Lab Training",
            "text": "Students gain hands-on experience through hospital postings, laboratory sessions and practical training as required by their programme."
        },
        {
            "title": "Healthcare Exposure",
            "text": "Exposure to hospitals, pharmacies and healthcare teams helps students understand professional practice."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships, projects and practical assignments provide experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Clinical and laboratory skill development",
        "Resume and interview preparation",
        "Council registration guidance",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Nursing / Pharmacy Admission Assistance",
        "KCET / Admission Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "Healthcare Aspirant",
            "review": "The counselling helped me compare nursing and pharmacy options and understand the eligibility rules that applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, the questions to ask about fees and the required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Nursing / Pharmacy Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "nursing courses",
    "ctaText": "Get professional guidance for course selection, eligibility, counselling and the VYMAKGI admission process."
};

const courses: Course[] = [
    {
        "title": "B.Sc Nursing",
        "duration": "4 Years",
        "type": "B.Sc Nursing",
        "description": "A four-year undergraduate nursing programme covering anatomy, physiology, nursing foundations, medical-surgical nursing, community health and midwifery, with supervised clinical training."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "B.Sc Nursing",
        "course": "B.Sc Nursing",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable regulator, the affiliating university and the admission authority.",
    "For B.Sc Nursing, candidates should have passed 10+2 / PUC with Physics, Chemistry, Biology and English with the minimum marks prescribed by the Indian Nursing Council and the university.",
    "Admission routes (KCET / KEA counselling, university or institution-level merit, management quota) vary by programme and should be confirmed with the college.",
    "Minimum qualifying marks, subject combinations and age limits can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / KEA Rank Card and Allotment Letter where applicable",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Medical Fitness Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs"
];

const tabs = [
    {
        id: "admission" as Tab,
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses" as Tab,
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility" as Tab,
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements" as Tab,
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact" as Tab,
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews" as Tab,
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, college, courses, feeRows, eligibility, requiredDocuments, tabs };
})()
} as const;

export type nursingCollegeDetailSlug = keyof typeof nursingCollegeDetails;
