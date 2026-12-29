// Centralized college detail records. Existing page data has been retained without adding colleges.
export const managementCollegeDetails = {
  "acharya-institute-of-graduate-studies": (() => {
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

const collegeImage = "/images/Management-Colleges/7.webp";

const collegeLogo = "/images/Management-Colleges/logo/7.webp";

const college = {
    "name": "Acharya Institute of Graduate Studies",
    "abbr": "AIGS",
    "headline": "AIGS Bengaluru",
    "titleLine1": "Acharya Institute",
    "titleLine2": "of Graduate Studies",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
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
            "BBA / B.Com"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An institution offering management, commerce and business-related programs with a focus on academic and professional development.",
        "Acharya Institute of Graduate Studies is a private institution located in Bengaluru, Karnataka. It is listed here for its BBA and B.Com programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA and B.Com. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "2 programmes listed: BBA and B.Com. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Acharya Institute of Graduate Studies is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Acharya Institute of Graduate Studies: BBA and B.Com.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Acharya Institute of Graduate Studies have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by AIGS for BBA and B.Com."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Acharya Institute of Graduate Studies should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the AIGS admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Typically 3–4 Years",
        "type": "BBA",
        "description": "An undergraduate management programme covering business fundamentals, accounting, marketing, finance, human resources and entrepreneurship."
    },
    {
        "title": "Bachelor of Commerce (B.Com)",
        "duration": "Typically 3–4 Years",
        "type": "B.Com",
        "description": "An undergraduate commerce programme covering accounting, taxation, business law, finance, economics and business management."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Com",
        "course": "Bachelor of Commerce (B.Com)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "alliance-university": (() => {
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

const collegeImage = "/images/Management-Colleges/6.webp";

const collegeLogo = "/images/Management-Colleges/logo/6.webp";

const college = {
    "name": "Alliance University",
    "abbr": "Alliance University",
    "headline": "Alliance University Bengaluru",
    "titleLine1": "Alliance",
    "titleLine2": "University",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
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
            "BBA / MBA / B.Com / BBA LLB"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A university offering business and management education across multiple areas with an industry-oriented learning approach.",
        "Alliance University is a private institution located in Bengaluru, Karnataka. It is listed here for its BBA, MBA, B.Com and BBA LLB programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA, MBA, B.Com and BBA LLB. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "4 programmes listed: BBA, MBA, B.Com and BBA LLB. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Alliance University is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Alliance University: BBA, MBA, B.Com and BBA LLB.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Alliance University have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by Alliance University for BBA, MBA, B.Com and BBA LLB."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Alliance University should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the Alliance University admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Typically 3–4 Years",
        "type": "BBA",
        "description": "An undergraduate management programme covering business fundamentals, accounting, marketing, finance, human resources and entrepreneurship."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    },
    {
        "title": "Bachelor of Commerce (B.Com)",
        "duration": "Typically 3–4 Years",
        "type": "B.Com",
        "description": "An undergraduate commerce programme covering accounting, taxation, business law, finance, economics and business management."
    },
    {
        "title": "BBA LLB (Integrated Law Programme)",
        "duration": "5 Years",
        "type": "BBA LLB",
        "description": "An integrated programme combining business administration with legal studies, including corporate law, contracts and constitutional law."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Com",
        "course": "Bachelor of Commerce (B.Com)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "BBA LLB",
        "course": "BBA LLB (Integrated Law Programme)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "bangalore-institute-of-technology": (() => {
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

const collegeImage = "/images/Management-Colleges/10.webp";

const collegeLogo = "/images/Management-Colleges/logo/10.webp";

const college = {
    "name": "Bangalore Institute of Technology",
    "abbr": "BIT",
    "headline": "BIT Bengaluru",
    "titleLine1": "Bangalore Institute",
    "titleLine2": "of Technology",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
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
            "MBA"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An established Bengaluru institution offering postgraduate management education alongside professional and technical programs.",
        "Bangalore Institute of Technology is a private institution located in Bengaluru, Karnataka. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Bangalore Institute of Technology is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Bangalore Institute of Technology: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Bangalore Institute of Technology have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by BIT for MBA."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Bangalore Institute of Technology should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the BIT admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "bangalore-university": (() => {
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

const collegeImage = "/images/Management-Colleges/9.webp";

const collegeLogo = "/images/Management-Colleges/logo/9.webp";

const college = {
    "name": "Bangalore University",
    "abbr": "Bangalore University",
    "headline": "Bangalore University",
    "titleLine1": "Bangalore",
    "titleLine2": "University",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "MBA"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A public university offering postgraduate management education and business-related academic programs.",
        "Bangalore University is a government institution located in Bengaluru, Karnataka. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Bangalore University is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Bangalore University: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Bangalore University have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by Bangalore University for MBA."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Bangalore University should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the Bangalore University admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "bms-college-of-engineering": (() => {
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

const collegeImage = "/images/Management-Colleges/11.webp";

const collegeLogo = "/images/Management-Colleges/logo/11.webp";

const college = {
    "name": "B.M.S. College of Engineering",
    "abbr": "BMSCE",
    "headline": "BMSCE Bengaluru",
    "titleLine1": "B.M.S. College",
    "titleLine2": "of Engineering",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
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
            "MBA"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An established institution offering professional and postgraduate management education in Bengaluru.",
        "B.M.S. College of Engineering is a private institution located in Bengaluru, Karnataka. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "B.M.S. College of Engineering is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for B.M.S. College of Engineering: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for B.M.S. College of Engineering have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by BMSCE for MBA."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for B.M.S. College of Engineering should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the BMSCE admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "christ-university": (() => {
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

const collegeImage = "/images/Management-Colleges/1.webp";

const collegeLogo = "/images/Management-Colleges/logo/1.webp";

const college = {
    "name": "Christ University",
    "abbr": "Christ University",
    "headline": "Christ University Bengaluru",
    "titleLine1": "Christ",
    "titleLine2": "University",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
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
            "BBA / MBA / B.Com / BBA LLB"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A well-established university offering management and business programs with a strong academic and professional learning environment.",
        "Christ University is a private institution located in Bengaluru, Karnataka. It is listed here for its BBA, MBA, B.Com and BBA LLB programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA, MBA, B.Com and BBA LLB. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "4 programmes listed: BBA, MBA, B.Com and BBA LLB. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Christ University is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Christ University: BBA, MBA, B.Com and BBA LLB.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Christ University have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by Christ University for BBA, MBA, B.Com and BBA LLB."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Christ University should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the Christ University admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Typically 3–4 Years",
        "type": "BBA",
        "description": "An undergraduate management programme covering business fundamentals, accounting, marketing, finance, human resources and entrepreneurship."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    },
    {
        "title": "Bachelor of Commerce (B.Com)",
        "duration": "Typically 3–4 Years",
        "type": "B.Com",
        "description": "An undergraduate commerce programme covering accounting, taxation, business law, finance, economics and business management."
    },
    {
        "title": "BBA LLB (Integrated Law Programme)",
        "duration": "5 Years",
        "type": "BBA LLB",
        "description": "An integrated programme combining business administration with legal studies, including corporate law, contracts and constitutional law."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Com",
        "course": "Bachelor of Commerce (B.Com)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "BBA LLB",
        "course": "BBA LLB (Integrated Law Programme)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-ahmedabad": (() => {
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

const collegeImage = "/images/Management-Colleges/13.webp";

const collegeLogo = "/images/Management-Colleges/logo/13.webp";

const college = {
    "name": "Indian Institute of Management Ahmedabad",
    "abbr": "IIM Ahmedabad",
    "headline": "IIM Ahmedabad",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Ahmedabad",
    "city": "Ahmedabad",
    "area": "Ahmedabad",
    "locationLine": "Ahmedabad, Gujarat",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Ahmedabad"
        ],
        [
            "Programmes",
            "MBA"
        ],
        [
            "State",
            "Gujarat"
        ]
    ],
    "about": [
        "A premier management institution offering postgraduate management education, executive programs and research opportunities.",
        "Indian Institute of Management Ahmedabad is a government institution located in Ahmedabad, Gujarat. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Ahmedabad is located in Ahmedabad, Gujarat. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Ahmedabad: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Ahmedabad have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Ahmedabad should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Ahmedabad admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-amritsar": (() => {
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

const collegeImage = "/images/Management-Colleges/23.webp";

const collegeLogo = "/images/Management-Colleges/logo/23.webp";

const college = {
    "name": "Indian Institute of Management Amritsar",
    "abbr": "IIM Amritsar",
    "headline": "IIM Amritsar",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Amritsar",
    "city": "Amritsar",
    "area": "Amritsar",
    "locationLine": "Amritsar, Punjab",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Amritsar"
        ],
        [
            "Programmes",
            "BBA / MBA"
        ],
        [
            "State",
            "Punjab"
        ]
    ],
    "about": [
        "A centrally funded management institution offering professional management education and business programs.",
        "Indian Institute of Management Amritsar is a government institution located in Amritsar, Punjab. It is listed here for its BBA and MBA programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA and MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "2 programmes listed: BBA and MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Amritsar is located in Amritsar, Punjab. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Amritsar: BBA and MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Amritsar have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Amritsar should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Amritsar admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Integrated programme – confirm duration",
        "type": "BBA",
        "description": "An integrated management programme offered at the institute. Please check the official website for its structure, duration and eligibility."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-bangalore": (() => {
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

const collegeImage = "/images/Management-Colleges/14.webp";

const collegeLogo = "/images/Management-Colleges/logo/14.webp";

const college = {
    "name": "Indian Institute of Management Bangalore",
    "abbr": "IIM Bangalore",
    "headline": "IIM Bangalore",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Bangalore",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Bengaluru"
        ],
        [
            "Programmes",
            "MBA"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A leading management institution offering postgraduate, executive and research programs in business and management.",
        "Indian Institute of Management Bangalore is a government institution located in Bengaluru, Karnataka. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Bangalore is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Bangalore: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Bangalore have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Bangalore should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Bangalore admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-bodh-gaya": (() => {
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

const collegeImage = "/images/Management-Colleges/21.webp";

const collegeLogo = "/images/Management-Colleges/logo/21.webp";

const college = {
    "name": "Indian Institute of Management Bodh Gaya",
    "abbr": "IIM Bodh Gaya",
    "headline": "IIM Bodh Gaya",
    "titleLine1": "Indian Institute of",
    "titleLine2": "Management Bodh Gaya",
    "city": "Bodh Gaya",
    "area": "Bodh Gaya",
    "locationLine": "Bodh Gaya, Bihar",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Bodh Gaya"
        ],
        [
            "Programmes",
            "BBA / MBA"
        ],
        [
            "State",
            "Bihar"
        ]
    ],
    "about": [
        "A centrally funded management institution offering integrated and postgraduate management education.",
        "Indian Institute of Management Bodh Gaya is a government institution located in Bodh Gaya, Bihar. It is listed here for its BBA and MBA programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA and MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "2 programmes listed: BBA and MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Bodh Gaya is located in Bodh Gaya, Bihar. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Bodh Gaya: BBA and MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Bodh Gaya have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Bodh Gaya should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Bodh Gaya admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Integrated programme – confirm duration",
        "type": "BBA",
        "description": "An integrated management programme offered at the institute. Please check the official website for its structure, duration and eligibility."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-calcutta": (() => {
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

const collegeImage = "/images/Management-Colleges/15.webp";

const collegeLogo = "/images/Management-Colleges/logo/15.webp";

const college = {
    "name": "Indian Institute of Management Calcutta",
    "abbr": "IIM Calcutta",
    "headline": "IIM Calcutta",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Calcutta",
    "city": "Kolkata",
    "area": "Kolkata",
    "locationLine": "Kolkata, West Bengal",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Kolkata"
        ],
        [
            "Programmes",
            "MBA"
        ],
        [
            "State",
            "West Bengal"
        ]
    ],
    "about": [
        "A premier management institution offering postgraduate business education, executive programs and research opportunities.",
        "Indian Institute of Management Calcutta is a government institution located in Kolkata, West Bengal. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Calcutta is located in Kolkata, West Bengal. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Calcutta: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Calcutta have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Calcutta should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Calcutta admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-indore": (() => {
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

const collegeImage = "/images/Management-Colleges/18.webp";

const collegeLogo = "/images/Management-Colleges/logo/18.webp";

const college = {
    "name": "Indian Institute of Management Indore",
    "abbr": "IIM Indore",
    "headline": "IIM Indore",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Indore",
    "city": "Indore",
    "area": "Indore",
    "locationLine": "Indore, Madhya Pradesh",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Indore"
        ],
        [
            "Programmes",
            "BBA / MBA"
        ],
        [
            "State",
            "Madhya Pradesh"
        ]
    ],
    "about": [
        "A leading management institution offering integrated and postgraduate programs in business and management.",
        "Indian Institute of Management Indore is a government institution located in Indore, Madhya Pradesh. It is listed here for its BBA and MBA programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA and MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "2 programmes listed: BBA and MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Indore is located in Indore, Madhya Pradesh. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Indore: BBA and MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Indore have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Indore should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Indore admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Integrated programme – confirm duration",
        "type": "BBA",
        "description": "An integrated management programme offered at the institute. Please check the official website for its structure, duration and eligibility."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-jammu": (() => {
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

const collegeImage = "/images/Management-Colleges/20.webp";

const collegeLogo = "/images/Management-Colleges/logo/20.webp";

const college = {
    "name": "Indian Institute of Management Jammu",
    "abbr": "IIM Jammu",
    "headline": "IIM Jammu",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Jammu",
    "city": "Jammu",
    "area": "Jammu",
    "locationLine": "Jammu, Jammu and Kashmir",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Jammu"
        ],
        [
            "Programmes",
            "BBA / MBA"
        ],
        [
            "State",
            "Jammu and Kashmir"
        ]
    ],
    "about": [
        "A management institution offering integrated and postgraduate education in business and management.",
        "Indian Institute of Management Jammu is a government institution located in Jammu, Jammu and Kashmir. It is listed here for its BBA and MBA programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA and MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "2 programmes listed: BBA and MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Jammu is located in Jammu, Jammu and Kashmir. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Jammu: BBA and MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Jammu have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Jammu should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Jammu admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Integrated programme – confirm duration",
        "type": "BBA",
        "description": "An integrated management programme offered at the institute. Please check the official website for its structure, duration and eligibility."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-kozhikode": (() => {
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

const collegeImage = "/images/Management-Colleges/17.webp";

const collegeLogo = "/images/Management-Colleges/logo/17.webp";

const college = {
    "name": "Indian Institute of Management Kozhikode",
    "abbr": "IIM Kozhikode",
    "headline": "IIM Kozhikode",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Kozhikode",
    "city": "Kozhikode",
    "area": "Kozhikode",
    "locationLine": "Kozhikode, Kerala",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Kozhikode"
        ],
        [
            "Programmes",
            "MBA"
        ],
        [
            "State",
            "Kerala"
        ]
    ],
    "about": [
        "A centrally funded management institution offering postgraduate, executive and professional management education.",
        "Indian Institute of Management Kozhikode is a government institution located in Kozhikode, Kerala. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Kozhikode is located in Kozhikode, Kerala. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Kozhikode: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Kozhikode have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Kozhikode should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Kozhikode admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-lucknow": (() => {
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

const collegeImage = "/images/Management-Colleges/16.webp";

const collegeLogo = "/images/Management-Colleges/logo/16.webp";

const college = {
    "name": "Indian Institute of Management Lucknow",
    "abbr": "IIM Lucknow",
    "headline": "IIM Lucknow",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Lucknow",
    "city": "Lucknow",
    "area": "Lucknow",
    "locationLine": "Lucknow, Uttar Pradesh",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Lucknow"
        ],
        [
            "Programmes",
            "MBA"
        ],
        [
            "State",
            "Uttar Pradesh"
        ]
    ],
    "about": [
        "A leading management institution offering postgraduate programs across business, management and related disciplines.",
        "Indian Institute of Management Lucknow is a government institution located in Lucknow, Uttar Pradesh. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Lucknow is located in Lucknow, Uttar Pradesh. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Lucknow: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Lucknow have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Lucknow should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Lucknow admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-ranchi": (() => {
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

const collegeImage = "/images/Management-Colleges/22.webp";

const collegeLogo = "/images/Management-Colleges/logo/22.webp";

const college = {
    "name": "Indian Institute of Management Ranchi",
    "abbr": "IIM Ranchi",
    "headline": "IIM Ranchi",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Ranchi",
    "city": "Ranchi",
    "area": "Ranchi",
    "locationLine": "Ranchi, Jharkhand",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Ranchi"
        ],
        [
            "Programmes",
            "BBA / MBA"
        ],
        [
            "State",
            "Jharkhand"
        ]
    ],
    "about": [
        "A management institution providing integrated and postgraduate education across business and professional disciplines.",
        "Indian Institute of Management Ranchi is a government institution located in Ranchi, Jharkhand. It is listed here for its BBA and MBA programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA and MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "2 programmes listed: BBA and MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Ranchi is located in Ranchi, Jharkhand. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Ranchi: BBA and MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Ranchi have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Ranchi should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Ranchi admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Integrated programme – confirm duration",
        "type": "BBA",
        "description": "An integrated management programme offered at the institute. Please check the official website for its structure, duration and eligibility."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-rohtak": (() => {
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

const collegeImage = "/images/Management-Colleges/19.webp";

const collegeLogo = "/images/Management-Colleges/logo/19.webp";

const college = {
    "name": "Indian Institute of Management Rohtak",
    "abbr": "IIM Rohtak",
    "headline": "IIM Rohtak",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Rohtak",
    "city": "Rohtak",
    "area": "Rohtak",
    "locationLine": "Rohtak, Haryana",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Rohtak"
        ],
        [
            "Programmes",
            "BBA / MBA"
        ],
        [
            "State",
            "Haryana"
        ]
    ],
    "about": [
        "A management institution offering integrated and postgraduate management programs with a professional academic environment.",
        "Indian Institute of Management Rohtak is a government institution located in Rohtak, Haryana. It is listed here for its BBA and MBA programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA and MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "2 programmes listed: BBA and MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Rohtak is located in Rohtak, Haryana. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Rohtak: BBA and MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Rohtak have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Rohtak should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Rohtak admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Integrated programme – confirm duration",
        "type": "BBA",
        "description": "An integrated management programme offered at the institute. Please check the official website for its structure, duration and eligibility."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-shillong": (() => {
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

const collegeImage = "/images/Management-Colleges/25.webp";

const collegeLogo = "/images/Management-Colleges/logo/25.webp";

const college = {
    "name": "Indian Institute of Management Shillong",
    "abbr": "IIM Shillong",
    "headline": "IIM Shillong",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Shillong",
    "city": "Shillong",
    "area": "Shillong",
    "locationLine": "Shillong, Meghalaya",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Shillong"
        ],
        [
            "Programmes",
            "MBA"
        ],
        [
            "State",
            "Meghalaya"
        ]
    ],
    "about": [
        "A centrally funded management institution offering postgraduate and executive programs in management.",
        "Indian Institute of Management Shillong is a government institution located in Shillong, Meghalaya. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Shillong is located in Shillong, Meghalaya. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Shillong: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Shillong have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Shillong should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Shillong admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-tiruchirappalli": (() => {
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

const collegeImage = "/images/Management-Colleges/27.webp";

const collegeLogo = "/images/Management-Colleges/logo/27.webp";

const college = {
    "name": "Indian Institute of Management Tiruchirappalli",
    "abbr": "IIM Tiruchirappalli",
    "headline": "IIM Tiruchirappalli",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Tiruchirappalli",
    "city": "Tiruchirappalli",
    "area": "Tiruchirappalli",
    "locationLine": "Tiruchirappalli, Tamil Nadu",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Tiruchirappalli"
        ],
        [
            "Programmes",
            "MBA"
        ],
        [
            "State",
            "Tamil Nadu"
        ]
    ],
    "about": [
        "A centrally funded management institution offering postgraduate and executive education in business and management.",
        "Indian Institute of Management Tiruchirappalli is a government institution located in Tiruchirappalli, Tamil Nadu. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Tiruchirappalli is located in Tiruchirappalli, Tamil Nadu. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Tiruchirappalli: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Tiruchirappalli have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Tiruchirappalli should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Tiruchirappalli admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-udaipur": (() => {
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

const collegeImage = "/images/Management-Colleges/26.webp";

const collegeLogo = "/images/Management-Colleges/logo/26.webp";

const college = {
    "name": "Indian Institute of Management Udaipur",
    "abbr": "IIM Udaipur",
    "headline": "IIM Udaipur",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Udaipur",
    "city": "Udaipur",
    "area": "Udaipur",
    "locationLine": "Udaipur, Rajasthan",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Udaipur"
        ],
        [
            "Programmes",
            "MBA"
        ],
        [
            "State",
            "Rajasthan"
        ]
    ],
    "about": [
        "A management institution offering postgraduate business education, research and professional learning opportunities.",
        "Indian Institute of Management Udaipur is a government institution located in Udaipur, Rajasthan. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Udaipur is located in Udaipur, Rajasthan. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Udaipur: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Udaipur have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Udaipur should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Udaipur admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "indian-institute-of-management-visakhapatnam": (() => {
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

const collegeImage = "/images/Management-Colleges/24.webp";

const collegeLogo = "/images/Management-Colleges/logo/24.webp";

const college = {
    "name": "Indian Institute of Management Visakhapatnam",
    "abbr": "IIM Visakhapatnam",
    "headline": "IIM Visakhapatnam",
    "titleLine1": "Indian Institute",
    "titleLine2": "of Management Visakhapatnam",
    "city": "Visakhapatnam",
    "area": "Visakhapatnam",
    "locationLine": "Visakhapatnam, Andhra Pradesh",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
    "affiliation": "Government Institution",
    "quickFacts": [
        [
            "Type",
            "Government"
        ],
        [
            "Location",
            "Visakhapatnam"
        ],
        [
            "Programmes",
            "MBA"
        ],
        [
            "State",
            "Andhra Pradesh"
        ]
    ],
    "about": [
        "A management institution offering postgraduate and professional education in business and management.",
        "Indian Institute of Management Visakhapatnam is a government institution located in Visakhapatnam, Andhra Pradesh. It is listed here for its MBA programme.",
        "Programme details shown on this page are based on the institution's listing for MBA. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "1 programme listed: MBA. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Indian Institute of Management Visakhapatnam is located in Visakhapatnam, Andhra Pradesh. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Indian Institute of Management Visakhapatnam: MBA.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Indian Institute of Management Visakhapatnam have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "CAT / IPMAT",
            "text": "Admission to MBA / PGP programmes at IIMs is generally based on CAT followed by the institute's own selection process, while integrated programmes use IPMAT / JIPMAT where applicable. Please confirm the current cycle on the official website."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Indian Institute of Management Visakhapatnam should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the IIM Visakhapatnam admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "jain-university": (() => {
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

const collegeImage = "/images/Management-Colleges/4.webp";

const collegeLogo = "/images/Management-Colleges/logo/4.webp";

const college = {
    "name": "Jain University",
    "abbr": "Jain University",
    "headline": "Jain University Bengaluru",
    "titleLine1": "Jain",
    "titleLine2": "University",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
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
            "BBA / MBA / B.Com / BBA LLB"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A private university offering undergraduate and postgraduate programs in business administration and management.",
        "Jain University is a private institution located in Bengaluru, Karnataka. It is listed here for its BBA, MBA, B.Com and BBA LLB programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA, MBA, B.Com and BBA LLB. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "4 programmes listed: BBA, MBA, B.Com and BBA LLB. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Jain University is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Jain University: BBA, MBA, B.Com and BBA LLB.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Jain University have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by Jain University for BBA, MBA, B.Com and BBA LLB."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Jain University should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the Jain University admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Typically 3–4 Years",
        "type": "BBA",
        "description": "An undergraduate management programme covering business fundamentals, accounting, marketing, finance, human resources and entrepreneurship."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    },
    {
        "title": "Bachelor of Commerce (B.Com)",
        "duration": "Typically 3–4 Years",
        "type": "B.Com",
        "description": "An undergraduate commerce programme covering accounting, taxation, business law, finance, economics and business management."
    },
    {
        "title": "BBA LLB (Integrated Law Programme)",
        "duration": "5 Years",
        "type": "BBA LLB",
        "description": "An integrated programme combining business administration with legal studies, including corporate law, contracts and constitutional law."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Com",
        "course": "Bachelor of Commerce (B.Com)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "BBA LLB",
        "course": "BBA LLB (Integrated Law Programme)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "kristu-jayanti-college": (() => {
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

const collegeImage = "/images/Management-Colleges/3.webp";

const collegeLogo = "/images/Management-Colleges/logo/3.webp";

const college = {
    "name": "Kristu Jayanti College",
    "abbr": "Kristu Jayanti",
    "headline": "Kristu Jayanti Bengaluru",
    "titleLine1": "Kristu",
    "titleLine2": "Jayanti College",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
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
            "BBA / MBA / B.Com"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A Bengaluru-based institution offering business and management programs with academic learning and practical exposure.",
        "Kristu Jayanti College is a private institution located in Bengaluru, Karnataka. It is listed here for its BBA, MBA and B.Com programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA, MBA and B.Com. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "3 programmes listed: BBA, MBA and B.Com. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Kristu Jayanti College is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Kristu Jayanti College: BBA, MBA and B.Com.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Kristu Jayanti College have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by Kristu Jayanti for BBA, MBA and B.Com."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Kristu Jayanti College should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the Kristu Jayanti admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Typically 3–4 Years",
        "type": "BBA",
        "description": "An undergraduate management programme covering business fundamentals, accounting, marketing, finance, human resources and entrepreneurship."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    },
    {
        "title": "Bachelor of Commerce (B.Com)",
        "duration": "Typically 3–4 Years",
        "type": "B.Com",
        "description": "An undergraduate commerce programme covering accounting, taxation, business law, finance, economics and business management."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Com",
        "course": "Bachelor of Commerce (B.Com)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "mount-carmel-college": (() => {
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

const collegeImage = "/images/Management-Colleges/2.webp";

const collegeLogo = "/images/Management-Colleges/logo/2.webp";

const college = {
    "name": "Mount Carmel College",
    "abbr": "MCC",
    "headline": "MCC Bengaluru",
    "titleLine1": "Mount",
    "titleLine2": "Carmel College",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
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
            "BBA / B.Com"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "An established Bengaluru institution offering undergraduate programs in management, commerce and business-related disciplines.",
        "Mount Carmel College is a private institution located in Bengaluru, Karnataka. It is listed here for its BBA and B.Com programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA and B.Com. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "2 programmes listed: BBA and B.Com. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Mount Carmel College is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Mount Carmel College: BBA and B.Com.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Mount Carmel College have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by MCC for BBA and B.Com."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Mount Carmel College should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the MCC admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Typically 3–4 Years",
        "type": "BBA",
        "description": "An undergraduate management programme covering business fundamentals, accounting, marketing, finance, human resources and entrepreneurship."
    },
    {
        "title": "Bachelor of Commerce (B.Com)",
        "duration": "Typically 3–4 Years",
        "type": "B.Com",
        "description": "An undergraduate commerce programme covering accounting, taxation, business law, finance, economics and business management."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Com",
        "course": "Bachelor of Commerce (B.Com)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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

const collegeImage = "/images/Management-Colleges/12.webp";

const collegeLogo = "/images/Management-Colleges/logo/12.webp";

const college = {
    "name": "M.S. Ramaiah University of Applied Sciences",
    "abbr": "MSRUAS",
    "headline": "MSRUAS Bengaluru",
    "titleLine1": "M.S. Ramaiah University",
    "titleLine2": "of Applied Sciences",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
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
            "MBA / B.Com / BBA LLB"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A university offering business and management programs with practical and application-oriented education.",
        "M.S. Ramaiah University of Applied Sciences is a private institution located in Bengaluru, Karnataka. It is listed here for its MBA, B.Com and BBA LLB programmes.",
        "Programme details shown on this page are based on the institution's listing for MBA, B.Com and BBA LLB. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "3 programmes listed: MBA, B.Com and BBA LLB. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "M.S. Ramaiah University of Applied Sciences is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for M.S. Ramaiah University of Applied Sciences: MBA, B.Com and BBA LLB.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for M.S. Ramaiah University of Applied Sciences have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by MSRUAS for MBA, B.Com and BBA LLB."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for M.S. Ramaiah University of Applied Sciences should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the MSRUAS admission process."
};

const courses: Course[] = [
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    },
    {
        "title": "Bachelor of Commerce (B.Com)",
        "duration": "Typically 3–4 Years",
        "type": "B.Com",
        "description": "An undergraduate commerce programme covering accounting, taxation, business law, finance, economics and business management."
    },
    {
        "title": "BBA LLB (Integrated Law Programme)",
        "duration": "5 Years",
        "type": "BBA LLB",
        "description": "An integrated programme combining business administration with legal studies, including corporate law, contracts and constitutional law."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Com",
        "course": "Bachelor of Commerce (B.Com)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "BBA LLB",
        "course": "BBA LLB (Integrated Law Programme)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "presidency-university": (() => {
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

const collegeImage = "/images/Management-Colleges/5.webp";

const collegeLogo = "/images/Management-Colleges/logo/5.webp";

const college = {
    "name": "Presidency University",
    "abbr": "Presidency University",
    "headline": "Presidency University Bengaluru",
    "titleLine1": "Presidency",
    "titleLine2": "University",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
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
            "BBA / MBA / B.Com"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A modern university offering management and business programs supported by contemporary academic facilities.",
        "Presidency University is a private institution located in Bengaluru, Karnataka. It is listed here for its BBA, MBA and B.Com programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA, MBA and B.Com. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "3 programmes listed: BBA, MBA and B.Com. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "Presidency University is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for Presidency University: BBA, MBA and B.Com.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for Presidency University have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by Presidency University for BBA, MBA and B.Com."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for Presidency University should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the Presidency University admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Typically 3–4 Years",
        "type": "BBA",
        "description": "An undergraduate management programme covering business fundamentals, accounting, marketing, finance, human resources and entrepreneurship."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    },
    {
        "title": "Bachelor of Commerce (B.Com)",
        "duration": "Typically 3–4 Years",
        "type": "B.Com",
        "description": "An undergraduate commerce programme covering accounting, taxation, business law, finance, economics and business management."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Com",
        "course": "Bachelor of Commerce (B.Com)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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
  "reva-university": (() => {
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

const collegeImage = "/images/Management-Colleges/8.webp";

const collegeLogo = "/images/Management-Colleges/logo/8.webp";

const college = {
    "name": "REVA University",
    "abbr": "REVA University",
    "headline": "REVA University Bengaluru",
    "titleLine1": "REVA",
    "titleLine2": "University",
    "city": "Bengaluru",
    "area": "Bengaluru",
    "locationLine": "Bengaluru, Karnataka",
    "kindLabel": "Management Education",
    "fieldLabel": "Management & Business Studies",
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
            "BBA / MBA / B.Com"
        ],
        [
            "State",
            "Karnataka"
        ]
    ],
    "about": [
        "A university offering business administration and management programs with practical and industry-oriented learning opportunities.",
        "REVA University is a private institution located in Bengaluru, Karnataka. It is listed here for its BBA, MBA and B.Com programmes.",
        "Programme details shown on this page are based on the institution's listing for BBA, MBA and B.Com. Specialisations, intake and the structure of each programme should be confirmed with the institution.",
        "Details such as year of establishment, approvals, accreditation, ranking, fees, placements and admission dates are not included in the source data and should be confirmed from the official website and regulator records before applying."
    ],
    "programmesLabel": "Management Programs",
    "coursesHeading": "Management Courses",
    "programmeCardText": "3 programmes listed: BBA, MBA and B.Com. Specialisations and intake should be confirmed with the institution.",
    "campusCardText": "REVA University is located in Bengaluru, Karnataka. Please check the official website for campus, hostel and student facilities.",
    "chooseStep": "Select the management programme based on your interests and career goals.",
    "counsellingStep": "Get guidance for entrance exams, counselling or applicable admission routes.",
    "coursesIntro": "Explore the programmes listed for REVA University: BBA, MBA and B.Com.",
    "feeHeaders": [
        "Tuition Fee",
        "Other Charges",
        "Total Programme Fee"
    ],
    "feeNote": "Fee figures for REVA University have not been published here because current official figures could not be verified. Please confirm the latest fees with the institution before applying. Hostel, transportation, examination and other applicable charges may be separate.",
    "examCards": [
        {
            "title": "Entrance Exams",
            "text": "Depending on the programme and institution, admission may consider scores in exams such as CAT, MAT, XAT, CMAT, KMAT, PGCET, CUET or CLAT. Please confirm the exams accepted by REVA University for BBA, MBA and B.Com."
        },
        {
            "title": "Selection Process",
            "text": "Many institutions combine entrance scores or academic merit with a group discussion or personal interview. The exact process for REVA University should be confirmed from its official admission notice."
        }
    ],
    "careerIntro": "Management programmes build professional skills through case studies, internships, live projects, industry interaction and placement preparation.",
    "careerCards": [
        {
            "title": "Career Preparation",
            "text": "Students can develop analytical, communication and leadership skills required for management careers."
        },
        {
            "title": "Industry Interaction",
            "text": "Guest lectures, live projects and corporate exposure can help students understand business expectations."
        },
        {
            "title": "Internships & Projects",
            "text": "Internships and live projects can provide practical experience alongside academic learning."
        }
    ],
    "careerSupport": [
        "Aptitude and analytical skill training",
        "Resume and interview preparation",
        "Group discussion practice",
        "Internship guidance",
        "Soft skill development",
        "Career counselling"
    ],
    "services": [
        "Course & Career Guidance",
        "College Admission Counselling",
        "Management Admission Assistance",
        "Entrance Exam Guidance",
        "Eligibility & Admission Guidance",
        "Fee & Scholarship Guidance",
        "Document Verification Assistance",
        "Complete Admission Support"
    ],
    "reviews": [
        {
            "name": "Student Review",
            "course": "BBA / MBA Aspirant",
            "review": "The counselling helped me compare management programmes and understand which entrance exams and eligibility rules applied to me."
        },
        {
            "name": "Parent Review",
            "course": "Parent",
            "review": "The team explained the admission process, fee questions to ask and required documents clearly and patiently."
        },
        {
            "name": "Student Review",
            "course": "Management Aspirant",
            "review": "Comparing colleges with a counsellor made it much easier to shortlist options and plan the next steps for admission."
        }
    ],
    "guidanceWord": "management courses",
    "ctaText": "Get professional guidance for course selection, eligibility, entrance exams and the REVA University admission process."
};

const courses: Course[] = [
    {
        "title": "Bachelor of Business Administration (BBA)",
        "duration": "Typically 3–4 Years",
        "type": "BBA",
        "description": "An undergraduate management programme covering business fundamentals, accounting, marketing, finance, human resources and entrepreneurship."
    },
    {
        "title": "Master of Business Administration (MBA)",
        "duration": "Typically 2 Years",
        "type": "MBA",
        "description": "A postgraduate management programme covering strategy, finance, marketing, operations, analytics, leadership and functional specialisations."
    },
    {
        "title": "Bachelor of Commerce (B.Com)",
        "duration": "Typically 3–4 Years",
        "type": "B.Com",
        "description": "An undergraduate commerce programme covering accounting, taxation, business law, finance, economics and business management."
    }
];

const feeRows: FeeRow[] = [
    {
        "code": "BBA",
        "course": "Bachelor of Business Administration (BBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "MBA",
        "course": "Master of Business Administration (MBA)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    },
    {
        "code": "B.Com",
        "course": "Bachelor of Commerce (B.Com)",
        "fees": [
            "Needs confirmation",
            "Needs confirmation",
            "Needs confirmation"
        ]
    }
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institution, its governing university or regulator, and the applicable admission authority.",
    "For undergraduate programmes (BBA / B.Com / BBA LLB), candidates should have completed 10+2 / PUC or an equivalent qualification; stream and minimum-mark requirements vary by institution.",
    "For MBA admission, candidates generally need a recognised bachelor's degree with the minimum aggregate marks set by the institution.",
    "Entrance exams vary: management programmes commonly use CAT, MAT, XAT, CMAT, KMAT or PGCET scores, while some undergraduate programmes use CUET, IPMAT, CLAT or institution-level tests.",
    "Some institutions also conduct their own entrance test, group discussion and personal interview as part of selection.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the programme and admission category."
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Graduation Marks Cards / Degree (for MBA)",
    "Entrance Exam Scorecard where applicable",
    "Transfer Certificate",
    "Migration Certificate where applicable",
    "Caste / Income Certificate where applicable",
    "Work Experience Certificate where applicable",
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

export type managementCollegeDetailSlug = keyof typeof managementCollegeDetails;
