// Centralized college detail records. Existing page data has been retained without adding colleges.
export const engineeringCollegeDetails = {
  "acharya-institute-of-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/1.webp";

const collegeLogo = "/images/Engg-collegs/logo/1.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Fee",
        course: "B.E.",
        tuition: "₹65,610",
        college: "₹20,000",
        university: "₹10,610",
        total: "₹96,220",
    },
    {
        category: "PG",
        course: "PG Programmes",
        tuition: "₹55,000",
        college: "Included",
        university: "₹42,800",
        total: "₹97,800",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card",
    "KEA / COMEDK Allotment Letter",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Income / Caste Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "aditya-college-of-engineering-and-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeName = "Aditya College of Engineering and Technology";

const collegeShortName = "ACET";

const collegeLocation = "Bengaluru";

const collegeImage = "/images/Engg-collegs/37.webp";

const collegeLogo = "/images/Engg-collegs/logo/37.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Covers programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Introduces artificial intelligence, machine learning, intelligent systems and data-driven applications.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Combines computer science fundamentals with data analytics, statistics and data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Covers cybersecurity concepts, network security, secure software development and information security practices.",
    },
    {
        title: "Information Technology",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Focuses on software development, information systems, databases, networking and digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Covers electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Introduces electrical systems, power systems, control systems, electrical machines and energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Covers mechanical design, manufacturing, thermal engineering, materials and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Introduces structural engineering, construction, surveying, transportation and infrastructure development.",
    },
];

const eligibility: string[] = [
    "Candidates must meet the current eligibility requirements prescribed by the applicable admission authority.",
    "Candidates seeking undergraduate engineering admission should have completed 10+2 or an equivalent qualification with the required subjects.",
    "Candidates must satisfy the prescribed minimum qualifying marks and subject requirements for their admission category.",
    "Eligible candidates may apply through the applicable state-level engineering entrance examination and counselling process.",
    "Admission through other entrance examinations or management quota, where available, is subject to current institute and regulatory rules.",
    "Candidates should verify the latest admission notification for eligibility, entrance examination and document requirements.",
];

const feeRows: FeeRow[] = [
    {
        category: "State Counselling",
        course: "B.Tech programmes",
        tuition: "Verify current fee",
        college: "Confirm with college",
        university: "Confirm applicable fee",
        total: "Confirm officially",
    },
    {
        category: "Other Admission Categories",
        course: "Eligible programmes",
        tuition: "Confirm with college",
        college: "Confirm with college",
        university: "Confirm applicable fee",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSC Marks Card",
    "12th / Intermediate Marks Memo",
    "Entrance Examination Rank Card",
    "Counselling / Allotment Letter",
    "Transfer Certificate",
    "Study Certificate, if required",
    "Migration Certificate, if applicable",
    "Income / Caste Certificate, if applicable",
    "Aadhaar Card or accepted identity proof",
    "Passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
    {
        id: "admission",
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses",
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility",
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements",
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact",
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews",
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeName, collegeShortName, collegeLocation, collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "akash-institute-of-engineering-and-technology": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/2.webp";

const collegeLogo = "/images/Engg-collegs/logo/2.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
  },
  {
    title: "Artificial Intelligence & Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combines artificial intelligence, data analytics, statistics, machine learning and data-driven computing applications.",
  },
  {
    title: "Computer Science Engineering – Cyber Security",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
  },
  {
    title: "Computer Science Engineering – Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
  },
];

const eligibility: string[] = [
  "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
  "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
  "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
  "Candidates may also seek admission through COMEDK UGET where applicable.",
  "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
  "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
  {
    category: "[VERIFY]",
    course: "B.E.",
    tuition: "[VERIFY]",
    college: "[VERIFY]",
    university: "[VERIFY]",
    total: "[VERIFY]",
  },
  {
    category: "[VERIFY]",
    course: "B.E. Management",
    tuition: "[VERIFY]",
    college: "[VERIFY]",
    university: "[VERIFY]",
    total: "[VERIFY]",
  },
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card",
  "KEA / COMEDK Allotment Letter",
  "Transfer Certificate",
  "Study Certificate",
  "Migration Certificate where applicable",
  "Income / Caste Certificate where applicable",
  "Aadhaar Card",
  "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "alliance-college-of-engineering-design": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/31.webp";

const collegeLogo = "/images/Engg-collegs/logo/31.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and the institute.",
    "Candidates seeking undergraduate engineering admission should check the required 10+2 / PUC qualification and subject combination.",
    "Entrance examination requirements depend on the programme and the applicable admission route.",
    "Candidates considering KCET / KEA counselling should verify the current eligibility and seat-allotment rules.",
    "Candidates considering COMEDK UGET should confirm whether the programme and admission category are covered by the current process.",
    "Minimum qualifying marks, subject combinations and admission requirements may vary according to the programme and category.",
];

const feeRows: FeeRow[] = [
    {
        category: "Confirm with Institute",
        course: "Undergraduate Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Other Admission Routes",
        course: "Applicable Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Entrance Exam Rank Card, if applicable",
    "Admission / Allotment Letter, if applicable",
    "Transfer Certificate",
    "Study Certificate, if required",
    "Migration Certificate, if applicable",
    "Income / Caste Certificate, if applicable",
    "Aadhaar Card or accepted identity proof",
    "Passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
    {
        id: "admission",
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses",
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility",
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements",
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact",
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews",
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "amc-engineering-college": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/3.webp";

const collegeLogo = "/images/Engg-collegs/logo/3.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
  },
  {
    title: "Artificial Intelligence & Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combines artificial intelligence, data analytics, statistics, machine learning and data-driven computing applications.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
  },
  {
    title: "Electrical & Electronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers electrical systems, electronics, power systems, control systems and electrical technology applications.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers structural engineering, construction, infrastructure, transportation, environmental engineering and related fields.",
  },
];

const eligibility: string[] = [
  "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
  "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
  "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
  "Candidates may also seek admission through COMEDK UGET where applicable.",
  "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
  "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
  {
    category: "College / Management",
    course: "B.E. Computer Science & Engineering",
    tuition: "₹3,65,000 / Year",
    college: "Included",
    university: "As Applicable",
    total: "₹3,65,000 / Year",
  },
  {
    category: "College / Management",
    course: "B.E. CSE - AIML",
    tuition: "₹3,00,000 / Year",
    college: "Included",
    university: "As Applicable",
    total: "₹3,00,000 / Year",
  },
  {
    category: "College / Management",
    course: "B.E. Artificial Intelligence & Machine Learning",
    tuition: "₹3,00,000 / Year",
    college: "Included",
    university: "As Applicable",
    total: "₹3,00,000 / Year",
  },
  {
    category: "College / Management",
    course: "B.E. CSE - Data Science",
    tuition: "₹2,50,000 / Year",
    college: "Included",
    university: "As Applicable",
    total: "₹2,50,000 / Year",
  },
  {
    category: "College / Management",
    course: "B.E. Electronics & Communication Engineering",
    tuition: "₹1,70,000 / Year",
    college: "Included",
    university: "As Applicable",
    total: "₹1,70,000 / Year",
  },
  {
    category: "College / Management",
    course: "B.E. Aeronautical Engineering",
    tuition: "₹1,40,000 / Year",
    college: "Included",
    university: "As Applicable",
    total: "₹1,40,000 / Year",
  },
  {
    category: "College / Management",
    course: "B.E. Electrical & Electronics Engineering",
    tuition: "₹95,000 / Year",
    college: "Included",
    university: "As Applicable",
    total: "₹95,000 / Year",
  },
  {
    category: "College / Management",
    course: "B.E. Mechanical Engineering",
    tuition: "₹95,000 / Year",
    college: "Included",
    university: "As Applicable",
    total: "₹95,000 / Year",
  },
  {
    category: "College / Management",
    course: "B.E. Civil Engineering",
    tuition: "₹95,000 / Year",
    college: "Included",
    university: "As Applicable",
    total: "₹95,000 / Year",
  },
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card",
  "KEA / COMEDK Allotment Letter",
  "Transfer Certificate",
  "Study Certificate",
  "Migration Certificate where applicable",
  "Income / Caste Certificate where applicable",
  "Aadhaar Card",
  "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "atria-institute-of-technology": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/4.webp";

const collegeLogo = "/images/Engg-collegs/logo/4.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore artificial intelligence, machine learning, intelligent systems and data-driven applications.",
  },
  {
    title: "Computer Science & Engineering (Data Science)",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Develop skills in data analytics, statistical modelling, machine learning and large-scale data processing.",
  },
  {
    title: "Computer Science & Design",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combine computing fundamentals with user-centred design, digital experiences and application development.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn software development, information systems, databases, networking and enterprise technologies.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study electronics, communication systems, embedded technologies, signal processing and digital systems.",
  },
  {
    title: "Robotics & Automation",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore robotics, automation, control systems, sensors and intelligent industrial applications.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn mechanical design, manufacturing, thermal engineering, materials and industrial processes.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study structural engineering, construction, infrastructure, transportation and environmental engineering.",
  },
  {
    title: "Master of Business Administration",
    duration: "2 Years",
    type: "MBA",
    description:
      "Develop knowledge of management, finance, marketing, business strategy and organisational leadership.",
  },
  {
    title: "Master of Computer Applications",
    duration: "2 Years",
    type: "MCA",
    description:
      "Build advanced knowledge of software development, computer applications, databases and IT systems.",
  },
  {
    title: "M.Tech in Computer Science & Engineering",
    duration: "2 Years",
    type: "M.Tech",
    description:
      "Pursue advanced study in computer science, specialised computing topics and technical research.",
  },
];

const feeRows: FeeRow[] = [
  {
    category: "KCET",
    course: "B.E. — eligible undergraduate programmes",
    tuition: "₹98,000",
    college: "₹20,000",
    university: "As applicable",
    total: "₹1,33,000*",
  },
  {
    category: "COMEDK",
    course: "B.E. — eligible undergraduate programmes",
    tuition: "₹2,15,000",
    college: "₹20,000",
    university: "As applicable",
    total: "₹2,50,000*",
  },
  {
    category: "PGCET",
    course: "MBA / MCA / M.Tech",
    tuition: "Confirm with college",
    college: "Confirm with college",
    university: "As applicable",
    total: "Confirm with college",
  },
  {
    category: "Management",
    course: "B.E. / MBA / MCA / M.Tech",
    tuition: "Confirm with college",
    college: "Confirm with college",
    university: "As applicable",
    total: "Confirm with college",
  },
];

const eligibility = [
  "Candidates must satisfy the academic and admission requirements applicable to their chosen programme.",
  "For B.E. admission, candidates generally need to complete 10+2 / PUC or an equivalent qualification with the required subjects.",
  "Eligible Karnataka candidates may apply through the KCET / KEA counselling process.",
  "Eligible candidates may seek B.E. admission through COMEDK UGET, subject to the applicable rules.",
  "For postgraduate programmes, candidates must meet the qualification and entrance requirements for the relevant course.",
  "MBA, MCA and M.Tech admissions may involve PGCET or other accepted routes, depending on the programme and current rules.",
  "Management admissions, where available, are subject to eligibility, merit, seat availability and applicable regulations.",
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card, if applicable",
  "KEA / COMEDK Allotment Letter, if applicable",
  "Degree Marks Cards for postgraduate courses",
  "Degree Certificate / Provisional Certificate",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Income / Caste Certificate, if applicable",
  "Aadhaar Card or accepted ID proof",
  "Passport-size photographs",
];

const tabs = [
  { id: "admission" as Tab, label: "Admission", icon: "GraduationCap" },
  { id: "courses" as Tab, label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility" as Tab, label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements" as Tab, label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact" as Tab, label: "Contact", icon: "Phone" },
  { id: "reviews" as Tab, label: "Reviews", icon: "Star" },
];

const admissionSteps = [
  {
    number: "01",
    title: "Choose a Course",
    description:
      "Compare available programmes and choose one that matches your academic interests and career plans.",
  },
  {
    number: "02",
    title: "Check Eligibility",
    description:
      "Review academic qualifications, entrance exams and the applicable admission category.",
  },
  {
    number: "03",
    title: "Apply & Attend Counselling",
    description:
      "Follow the relevant entrance examination, counselling or application process.",
  },
  {
    number: "04",
    title: "Complete Admission",
    description:
      "Submit the required documents and confirm the final fees and admission formalities.",
  },
];
return { collegeImage, collegeLogo, courses, feeRows, eligibility, requiredDocuments, tabs, admissionSteps };
})(),
  "bangalore-institute-of-technology": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  course: string;
  kcet: string;
  comedk: string;
  management: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/5.webp";

const collegeLogo = "/images/Engg-collegs/logo/5.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study programming, algorithms, software development, databases, computer networks and modern computing technologies.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore information systems, software engineering, databases, networking and emerging information technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn AI concepts, machine learning, intelligent systems, data-driven applications and emerging technologies.",
  },
  {
    title: "Computer Science & Engineering (Data Science)",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focus on data analysis, statistics, machine learning, databases and large-scale data processing.",
  },
  {
    title: "CSE (IoT & Cyber Security)",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore connected devices, network security, cybersecurity, Internet of Things and blockchain-related technologies.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study electronic circuits, communication systems, signal processing, embedded systems and digital electronics.",
  },
  {
    title: "Electrical & Electronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn electrical machines, power systems, control systems, electronics and electrical engineering applications.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore mechanical design, manufacturing, thermal engineering, materials and industrial production systems.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study structural engineering, construction, infrastructure, transportation and environmental engineering.",
  },
  {
    title: "Electronics & Instrumentation Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focus on measurement systems, sensors, instrumentation, industrial automation and process control.",
  },
  {
    title: "Electronics & Telecommunication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn communication networks, electronic systems, signal processing and telecommunication technologies.",
  },
  {
    title: "Industrial Engineering & Management",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore production systems, operations, quality management, industrial engineering and process improvement.",
  },
  {
    title: "Robotics & Artificial Intelligence",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study robotics, automation, intelligent machines, control systems and artificial intelligence applications.",
  },
  {
    title: "Electronics Engineering (VLSI Design & Technology)",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn digital electronics, semiconductor devices, integrated circuits and VLSI design fundamentals.",
  },
  {
    title: "Master of Computer Applications",
    duration: "2 Years",
    type: "MCA",
    description:
      "A postgraduate programme focused on computer applications, software development and information technology.",
  },
  {
    title: "Master of Business Administration",
    duration: "2 Years",
    type: "MBA",
    description:
      "A postgraduate programme covering management principles, business strategy and organisational operations.",
  },
  {
    title: "M.Tech Programmes",
    duration: "2 Years",
    type: "M.Tech",
    description:
      "Postgraduate engineering study in selected specialisations. Confirm current specialisations and intake with BIT.",
  },
];

const feeRows: FeeRow[] = [
  {
    course: "Computer Science & Engineering",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹4,50,000",
  },
  {
    course: "Artificial Intelligence & Machine Learning",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹4,00,000",
  },
  {
    course: "CSE (Data Science)",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹4,00,000",
  },
  {
    course: "CSE (IoT & Cyber Security)",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹3,50,000",
  },
  {
    course: "Information Science & Engineering",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹3,50,000",
  },
  {
    course: "Electronics & Communication Engineering",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹3,00,000",
  },
  {
    course: "Robotics & Artificial Intelligence",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹3,00,000",
  },
  {
    course: "Electronics Engineering (VLSI Design)",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹3,00,000",
  },
  {
    course: "Electronics & Telecommunication Engineering",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹2,50,000",
  },
  {
    course: "Electronics & Instrumentation Engineering",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹2,50,000",
  },
  {
    course: "Electrical & Electronics Engineering",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹2,50,000",
  },
  {
    course: "Mechanical Engineering",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹2,50,000",
  },
  {
    course: "Civil Engineering",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹2,00,000",
  },
  {
    course: "Industrial Engineering & Management",
    kcet: "₹1,07,495",
    comedk: "Approx. ₹3,01,088",
    management: "Approx. ₹2,00,000",
  },
];

const eligibility = [
  "Candidates must meet the current eligibility criteria prescribed by the relevant admission authority and Visvesvaraya Technological University.",
  "For first-year B.E. admission, candidates should have passed 2nd PUC / Class 12 or an equivalent recognised examination.",
  "Candidates must satisfy the prescribed subject requirements, including Physics and Mathematics and an accepted optional subject.",
  "The general eligibility criteria published by BIT specify a minimum of 45% aggregate marks in the prescribed subjects for general merit candidates. Reserved-category requirements may differ.",
  "KCET / KEA counselling and COMEDK UGET are applicable admission routes for eligible candidates.",
  "Diploma candidates seeking lateral entry should check the current Diploma CET eligibility and admission rules.",
  "Eligibility, seat availability and fees may vary by course, category and admission route. Confirm the current requirements before applying.",
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card, if applicable",
  "KEA / COMEDK Allotment Letter, if applicable",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Caste / Income Certificate, if applicable",
  "Aadhaar Card",
  "Passport-size photographs",
];

const tabs = [
  { id: "admission" as Tab, label: "Admission", icon: "GraduationCap" },
  { id: "courses" as Tab, label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility" as Tab, label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements" as Tab, label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact" as Tab, label: "Contact", icon: "Phone" },
  { id: "reviews" as Tab, label: "Reviews", icon: "Star" },
];
return { collegeImage, collegeLogo, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "bangalore-technological-institute": (() => {
type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/6.webp";

const collegeLogo = "/images/Engg-collegs/logo/6.webp";

const courses = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study programming, algorithms, software development, databases, computer networks and modern computing technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore artificial intelligence, machine learning, intelligent systems and data-driven applications.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn electronic circuits, communication systems, embedded systems, signal processing and digital electronics.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore mechanical design, manufacturing, thermal engineering, materials and industrial production.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study structural engineering, construction technology, infrastructure and environmental engineering.",
  },
  {
    title: "Robotics & Artificial Intelligence",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn robotics, automation, intelligent machines, control systems and AI applications.",
  },
  {
    title: "Computer Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Develop foundations in computer hardware, software, programming and computing systems.",
  },
  {
    title: "Computer Science & Engineering (Data Science)",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore data analytics, databases, statistical methods, machine learning and data processing.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study information systems, software engineering, databases, cloud technologies and networking.",
  },
];

const feeRows = [
  {
    course: "Computer Science & Engineering (CSE)",
    duration: "4 Years",
    fees: "Approx. ₹7.4 Lakhs",
  },
  {
    course: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    fees: "Approx. ₹7.4 Lakhs",
  },
  {
    course: "Electronics & Communication Engineering",
    duration: "4 Years",
    fees: "Approx. ₹5 Lakhs",
  },
  {
    course: "Robotics & Artificial Intelligence",
    duration: "4 Years",
    fees: "Approx. ₹5 Lakhs",
  },
  {
    course: "Computer Science & Engineering (Data Science)",
    duration: "4 Years",
    fees: "Approx. ₹4.36 Lakhs",
  },
  {
    course: "Information Science & Engineering",
    duration: "4 Years",
    fees: "Approx. ₹5 Lakhs",
  },
  {
    course: "Mechanical Engineering",
    duration: "4 Years",
    fees: "Approx. ₹3 Lakhs",
  },
  {
    course: "Civil Engineering",
    duration: "4 Years",
    fees: "Approx. ₹3 Lakhs",
  },
  {
    course: "Computer Engineering",
    duration: "4 Years",
    fees: "Confirm with college",
  },
];

const eligibility = [
  "Candidates must meet the current eligibility rules prescribed by the Karnataka admission authorities and the institution.",
  "For first-year B.E. admission, candidates must have passed 2nd PUC / Class 12 or an equivalent recognised examination.",
  "Physics, Chemistry and Mathematics are required core subjects for the applicable engineering admission route.",
  "The published general eligibility criteria specify a minimum aggregate of 45% in the prescribed subjects. The applicable minimum for reserved categories should be confirmed under current rules.",
  "KCET / KEA and COMEDK UGET are admission routes for eligible candidates.",
  "Management quota, NRI and lateral-entry options may be available subject to current eligibility and seat availability.",
  "Admission requirements, fees, intake and seat availability may change by academic year. Verify the latest official notification before applying.",
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card, if applicable",
  "KEA / COMEDK Allotment Letter, if applicable",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Caste / Income Certificate, if applicable",
  "Aadhaar Card",
  "Passport-size photographs",
];

const tabs = [
  { id: "admission" as Tab, label: "Admission", icon: "GraduationCap" },
  { id: "courses" as Tab, label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility" as Tab, label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements" as Tab, label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact" as Tab, label: "Contact", icon: "Phone" },
  { id: "reviews" as Tab, label: "Reviews", icon: "Star" },
];
return { collegeImage, collegeLogo, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "bgs-college-of-engineering-and-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/36.webp";

const collegeLogo = "/images/Engg-collegs/logo/36.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Study programming, algorithms, data structures, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Explore information systems, software development, databases, networking, web technologies and modern digital applications.",
    },
    {
        title: "Computer Science & Design",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combine computer science fundamentals with design thinking, user experience, digital interfaces and creative technology solutions.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Learn artificial intelligence, machine learning, intelligent systems, predictive modelling and data-driven applications.",
    },
    {
        title: "Artificial Intelligence & Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Explore data analytics, statistics, machine learning, data engineering and practical applications of artificial intelligence.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the current eligibility criteria prescribed by the college, VTU and the applicable admission authority.",
    "Applicants should have passed 10+2 / PUC or an equivalent qualifying examination.",
    "Physics and Mathematics are required subjects, with an eligible additional subject such as Chemistry, Computer Science or Electronics, subject to current regulations.",
    "Candidates applying through KCET must satisfy the applicable KEA eligibility and counselling requirements.",
    "Candidates may apply through COMEDK UGET where eligible and subject to the current admission rules.",
    "Management quota admissions are subject to available seats, institutional admission procedures and applicable regulations.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / KCET",
        course: "B.E. Programmes",
        tuition: "Confirm with KEA",
        college: "Confirm with college",
        university: "Confirm officially",
        total: "Verify current fee",
    },
    {
        category: "COMEDK",
        course: "B.E. Programmes",
        tuition: "Confirm with COMEDK",
        college: "Confirm with college",
        university: "Confirm officially",
        total: "Verify current fee",
    },
    {
        category: "Management",
        course: "B.E. Programmes",
        tuition: "Contact college",
        college: "Contact college",
        university: "Confirm officially",
        total: "Request fee details",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card, if applicable",
    "KEA / COMEDK Allotment Letter, if applicable",
    "Transfer Certificate",
    "Study Certificate, if required",
    "Migration Certificate, if applicable",
    "Caste / Income Certificate, if applicable",
    "Aadhaar Card or valid ID",
    "Passport-size photographs",
];

const tabs: {
    id: Tab;
    label: string;
    icon: string;
}[] = [
    {
        id: "admission",
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses",
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility",
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements",
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact",
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews",
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "bms-college-of-engineering": (() => {
type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  course: string;
  managementFee: string;
  comedkFee: string;
};

const collegeImage = "/images/Engg-collegs/7.webp";

const collegeLogo = "/images/Engg-collegs/logo/7.webp";

const courses: Course[] = [
  {
    title: "Computer Science and Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study programming, algorithms, operating systems, databases, software engineering, computer networks and modern computing technologies.",
  },
  {
    title: "Artificial Intelligence and Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore machine learning, intelligent systems, deep learning, automation and AI-based applications.",
  },
  {
    title: "Artificial Intelligence and Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn data analytics, statistical modelling, artificial intelligence, machine learning and data-driven decision-making.",
  },
  {
    title: "Computer Science and Engineering (Data Science)",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Develop skills in data engineering, analytics, programming, database systems and intelligent applications.",
  },
  {
    title: "CSE - IoT and Cyber Security",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore connected devices, network security, cybersecurity, blockchain technologies and secure computing.",
  },
  {
    title: "Computer Science and Business Systems",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combine computing, software development, business processes, analytics and technology management.",
  },
  {
    title: "Electronics and Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study electronic circuits, communication networks, embedded systems, signal processing and digital electronics.",
  },
  {
    title: "Electrical and Electronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn electrical machines, power systems, electrical circuits, control systems and energy technologies.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore mechanical design, manufacturing, materials, thermal engineering, production and industrial systems.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study structural engineering, construction, transportation, environmental engineering and infrastructure.",
  },
  {
    title: "Chemical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn chemical process design, process control, thermodynamics, industrial chemistry and process engineering.",
  },
  {
    title: "Biotechnology",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore biological systems, biotechnology, bioprocessing, molecular biology and related engineering applications.",
  },
  {
    title: "Industrial Engineering and Management",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combine engineering principles with operations, productivity, quality management and business processes.",
  },
];

const feeRows: FeeRow[] = [
  {
    course: "Computer Science and Engineering",
    managementFee: "₹15,00,000",
    comedkFee: "₹3,01,100",
  },
  {
    course: "Artificial Intelligence and Machine Learning",
    managementFee: "₹12,50,000",
    comedkFee: "₹3,01,100",
  },
  {
    course: "Artificial Intelligence and Data Science",
    managementFee: "₹12,00,000",
    comedkFee: "₹3,01,100",
  },
  {
    course: "CSE - Data Science",
    managementFee: "₹12,00,000",
    comedkFee: "₹3,01,100",
  },
  {
    course: "CSE - IoT and Cyber Security",
    managementFee: "₹12,00,000",
    comedkFee: "₹3,01,100",
  },
  {
    course: "Computer Science and Business Systems",
    managementFee: "₹10,00,000",
    comedkFee: "Not verified",
  },
  {
    course: "Electronics and Communication Engineering",
    managementFee: "₹9,00,000",
    comedkFee: "₹3,01,100",
  },
  {
    course: "Electrical and Electronics Engineering",
    managementFee: "₹6,00,000",
    comedkFee: "Check official fee notice",
  },
  {
    course: "Mechanical Engineering",
    managementFee: "₹6,00,000",
    comedkFee: "₹3,01,100",
  },
  {
    course: "Civil Engineering",
    managementFee: "₹6,00,000",
    comedkFee: "Check official fee notice",
  },
  {
    course: "Chemical Engineering",
    managementFee: "₹4,00,000",
    comedkFee: "Not verified",
  },
  {
    course: "Biotechnology",
    managementFee: "₹7,00,000",
    comedkFee: "₹2,29,390",
  },
  {
    course: "Industrial Engineering and Management",
    managementFee: "₹6,00,000",
    comedkFee: "Not verified",
  },
];

const eligibility = [
  "Candidates should have passed 2nd PUC / Class 12 or an equivalent qualification.",
  "Physics and Mathematics are compulsory subjects for B.E. admission.",
  "Candidates must have Chemistry, Biotechnology, Biology, Computer Science or Electronics as an eligible optional subject under the applicable rules.",
  "The official BMSCE eligibility page specifies 45% aggregate in the prescribed subjects for general merit candidates.",
  "The published eligibility page specifies 40% for the listed reserved categories, subject to applicable rules.",
  "Candidates must qualify in the applicable KEA / KCET or COMEDK examination for the relevant admission route.",
  "Management-quota candidates must also satisfy the college's current entrance examination and admission requirements.",
  "Diploma holders may qualify for lateral-entry admission subject to the applicable eligibility conditions.",
];

const requiredDocuments = [
  "SSLC / Class 10 marks card",
  "2nd PUC / Class 12 marks card",
  "KCET / COMEDK rank card",
  "Entrance examination scorecard",
  "KEA / COMEDK allotment letter",
  "Transfer certificate",
  "Study certificate",
  "Migration certificate, if applicable",
  "Caste / income certificate, if applicable",
  "Aadhaar card and photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "admission", label: "Admission", icon: "GraduationCap" },
  { id: "courses", label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility", label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements", label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact", label: "Contact", icon: "Phone" },
  { id: "reviews", label: "Reviews", icon: "Star" },
];
return { collegeImage, collegeLogo, courses, feeRows, eligibility, requiredDocuments, tabs };
})(),
  "bms-institute-of-technology-management": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/8.webp";

const collegeLogo = "/images/Engg-collegs/logo/8.webp";

const collegeName = "BMS Institute of Technology and Management";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
  },
  {
    title: "Computer Science & Engineering – Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
  },
  {
    title: "Computer Science & Engineering – Cyber Security",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers cybersecurity, network security, ethical hacking, secure software development and information security practices.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers programming, software development, information systems, databases, networking and digital technologies.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
  },
  {
    title: "Electrical & Electronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on electrical systems, electronics, power systems, control systems and electrical machines.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on mechanical design, manufacturing, thermal engineering, materials and industrial applications.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers structural engineering, construction, transportation, environmental engineering and infrastructure development.",
  },
  {
    title: "Aeronautical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Introduces aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
  },
  {
    title: "Biotechnology",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combines engineering principles with biological sciences, biotechnology applications and industrial processes.",
  },
  {
    title: "Mechatronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Integrates mechanical engineering, electronics, automation, robotics and intelligent manufacturing technologies.",
  },
  {
    title: "Robotics & Artificial Intelligence",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on robotics, automation, artificial intelligence, sensors, control systems and intelligent machines.",
  },
];

const eligibility = [
  "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
  "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
  "Eligible Karnataka candidates may participate through the applicable KCET / KEA counselling process.",
  "Candidates may also seek admission through COMEDK UGET where applicable.",
  "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
  "Minimum qualifying marks, subject combinations and entrance requirements vary according to the admission category.",
];

const feeRows: FeeRow[] = [
  {
    category: "KEA / State Fee",
    course: "B.E.",
    tuition: "₹65,610",
    college: "₹20,000",
    university: "₹10,610",
    total: "₹96,220",
  },
  {
    category: "PG",
    course: "PG Programmes",
    tuition: "₹55,000",
    college: "Included",
    university: "₹42,800",
    total: "₹97,800",
  },
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card",
  "KEA / COMEDK Allotment Letter",
  "Transfer Certificate",
  "Study Certificate",
  "Migration Certificate where applicable",
  "Income / Caste Certificate where applicable",
  "Aadhaar Card",
  "Passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "admission", label: "Admission", icon: "GraduationCap" },
  { id: "courses", label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility", label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements", label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact", label: "Contact", icon: "Phone" },
  { id: "reviews", label: "Reviews", icon: "Star" },
];

const processSteps = [
  {
    number: "01",
    title: "Choose Course",
    description:
      "Select an engineering programme based on your interests and career goals.",
  },
  {
    number: "02",
    title: "Check Eligibility",
    description:
      "Verify academic qualifications and applicable entrance requirements.",
  },
  {
    number: "03",
    title: "Counselling",
    description:
      "Get guidance for KCET, COMEDK or applicable admission routes.",
  },
  {
    number: "04",
    title: "Complete Admission",
    description:
      "Submit documents and complete the applicable admission formalities.",
  },
];

const placementServices = [
  "Technical skill development",
  "Resume and interview preparation",
  "Industry-oriented projects",
  "Internship guidance",
  "Soft skill development",
  "Career counselling",
];

const consultancyServices = [
  "Course & Career Guidance",
  "College Admission Counselling",
  "Engineering Admission Assistance",
  "KCET / COMEDK Guidance",
  "Eligibility & Admission Guidance",
  "Fee & Scholarship Guidance",
  "Document Verification Assistance",
  "Complete Admission Support",
];

const reviews = [
  {
    name: "Student Review",
    course: "Engineering Student",
    review:
      "The admission process and course selection guidance helped me understand my available engineering options.",
  },
  {
    name: "Parent Review",
    course: "Parent",
    review:
      "The counselling support helped us understand the admission process, eligibility and required documents.",
  },
  {
    name: "Student Review",
    course: "B.E. Aspirant",
    review:
      "The guidance made it easier to compare courses and understand the next steps for engineering admission.",
  },
];
return { collegeImage, collegeLogo, collegeName, courses, eligibility, feeRows, requiredDocuments, tabs, processSteps, placementServices, consultancyServices, reviews };
})(),
  "bms-university": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/42.webp";

const collegeLogo = "/images/Engg-collegs/logo/42.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "Confirm officially",
        type: "Engineering",
        description:
            "Explore programming, algorithms, software development, databases and modern computing concepts. Confirm the current programme and qualification offered by BMS University.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "Confirm officially",
        type: "Technology",
        description:
            "Explore artificial intelligence, machine learning, data-driven applications and intelligent systems. Check the university's current course catalogue for availability.",
    },
    {
        title: "Electronics & Communication",
        duration: "Confirm officially",
        type: "Engineering",
        description:
            "Learn about electronics, communication systems, embedded technologies and digital systems, subject to the university's current programme offerings.",
    },
    {
        title: "Mechanical Engineering",
        duration: "Confirm officially",
        type: "Engineering",
        description:
            "Explore mechanical design, manufacturing, materials, thermal engineering and industrial applications if offered in the current academic year.",
    },
    {
        title: "Civil Engineering",
        duration: "Confirm officially",
        type: "Engineering",
        description:
            "Study structural concepts, construction, infrastructure, environmental engineering and related disciplines if available in the current course catalogue.",
    },
    {
        title: "Management Studies",
        duration: "Confirm officially",
        type: "Management",
        description:
            "Explore management, business strategy, organisational behaviour and decision-making through programmes confirmed in the university's current prospectus.",
    },
    {
        title: "Commerce",
        duration: "Confirm officially",
        type: "Commerce",
        description:
            "Build foundational knowledge in accounting, finance, business operations and commerce through an applicable university programme.",
    },
    {
        title: "Computer Applications",
        duration: "Confirm officially",
        type: "Computing",
        description:
            "Explore software applications, programming fundamentals, databases and information technology through an available programme.",
    },
    {
        title: "Basic Sciences",
        duration: "Confirm officially",
        type: "Science",
        description:
            "Review the university's current science programmes and available subject combinations before selecting a course.",
    },
    {
        title: "Architecture and Design",
        duration: "Confirm officially",
        type: "Design",
        description:
            "Check the official course catalogue for architecture or design programmes, applicable entrance examinations and professional approval requirements.",
    },
];

const eligibility: string[] = [
    "Applicants must meet the current eligibility criteria specified by BMS University for their selected programme.",
    "Undergraduate applicants generally need to have completed 10+2 / PUC or an equivalent qualification, subject to course-specific requirements.",
    "Required subjects and minimum qualifying marks vary by programme and admission category.",
    "Certain programmes may require an entrance examination, aptitude test, portfolio or interview.",
    "Engineering applicants should confirm the accepted entrance examinations and admission routes for the relevant academic year.",
    "Applicants must follow the university's current application, document verification and admission procedures.",
];

const feeRows: FeeRow[] = [
    {
        category: "Undergraduate",
        course: "Applicable UG programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Postgraduate",
        course: "Applicable PG programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Degree Marks Cards, if applicable",
    "Entrance Examination Scorecard, if required",
    "Admission Offer Letter",
    "Transfer Certificate",
    "Study Certificate, if required",
    "Migration Certificate, if applicable",
    "Identity Proof",
    "Passport-size Photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "brindavan-college-of-engineering": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/9.webp";

const collegeLogo = "/images/Engg-collegs/logo/9.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, algorithms, databases, software engineering, computer networks and computing fundamentals.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Explores artificial intelligence, machine learning, data-driven applications and intelligent computing systems.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers electronic circuits, communication systems, embedded systems and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Introduces electrical systems, electronics, electrical machines, power systems and control systems.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers mechanical design, manufacturing, materials, thermal engineering and production systems.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Introduces structural engineering, construction, surveying, transportation and infrastructure development.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "Eligible candidates may apply through KCET / KEA counselling, subject to the applicable admission rules.",
    "Candidates may also seek admission through COMEDK UGET where the course and admission category are eligible.",
    "Management quota admission, if available, is subject to current institutional rules and applicable regulations.",
    "Minimum marks, subject combinations and entrance requirements vary according to the programme and admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E.",
        tuition: "Confirm current fee",
        college: "Confirm current fee",
        university: "Confirm current fee",
        total: "Verify officially",
    },
    {
        category: "Management Quota",
        course: "B.E.",
        tuition: "Request quotation",
        college: "Confirm with college",
        university: "Confirm with college",
        total: "Verify officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card, where applicable",
    "KEA / COMEDK Allotment Letter, where applicable",
    "Transfer Certificate",
    "Study Certificate, where applicable",
    "Migration Certificate, where applicable",
    "Income / Caste Certificate, where applicable",
    "Aadhaar Card or accepted identity proof",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "cambridge-institute-of-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/11.webp";

const collegeLogo = "/images/Engg-collegs/logo/11.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "Typically 4 Years",
        type: "B.E.",
        description:
            "Covers programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "Typically 4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems and data-driven applications.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "Typically 4 Years",
        type: "B.E.",
        description:
            "Introduces computer science, data analytics, statistics, data processing and machine learning applications.",
    },
    {
        title: "Information Science & Engineering",
        duration: "Typically 4 Years",
        type: "B.E.",
        description:
            "Covers software development, information systems, databases, networking and digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "Typically 4 Years",
        type: "B.E.",
        description:
            "Explores electronic circuits, communication systems, embedded systems, signal processing and related technologies.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "Typically 4 Years",
        type: "B.E.",
        description:
            "Covers electrical systems, electrical machines, electronics, power systems and control engineering.",
    },
    {
        title: "Mechanical Engineering",
        duration: "Typically 4 Years",
        type: "B.E.",
        description:
            "Introduces mechanical design, manufacturing, thermal engineering, materials and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "Typically 4 Years",
        type: "B.E.",
        description:
            "Covers construction, structural engineering, surveying, transportation and infrastructure development.",
    },
];

const eligibility = [
    "Candidates must meet the eligibility criteria prescribed by the applicable admission authority and current regulations.",
    "Applicants for undergraduate engineering programmes generally need to complete 10+2 / PUC or an equivalent qualification.",
    "Candidates must meet the prescribed subject requirements, including applicable mathematics and science requirements.",
    "Eligible candidates may apply through KCET / KEA counselling, subject to the current admission rules.",
    "COMEDK UGET may be another admission route where applicable.",
    "Eligibility, qualifying marks and admission procedures can differ by category and admission route. Confirm the latest requirements before applying.",
];

const feeRows: FeeRow[] = [
    {
        category: "KCET / KEA",
        course: "B.E. programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "COMEDK",
        course: "B.E. programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "Eligible programmes",
        tuition: "Contact institute",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Contact institute",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card, if applicable",
    "KEA / COMEDK Allotment Letter, if applicable",
    "Transfer Certificate",
    "Study Certificate, if required",
    "Migration Certificate, if applicable",
    "Income / Caste Certificate, if applicable",
    "Aadhaar Card or accepted identity proof",
    "Recent passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "admission", label: "Admission", icon: "GraduationCap" },
    { id: "courses", label: "Courses & Fees", icon: "Building2" },
    { id: "eligibility", label: "Eligibility & Exams", icon: "CheckCircle2" },
    { id: "placements", label: "Placements", icon: "BriefcaseBusiness" },
    { id: "contact", label: "Contact", icon: "Phone" },
    { id: "reviews", label: "Reviews", icon: "Star" },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "cmn-institute-of-technology": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/38.webp";

const collegeLogo = "/images/Engg-collegs/logo/38.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers programming, algorithms, databases, software engineering, computer networks and computing technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Introduces artificial intelligence, machine learning, intelligent systems and data-driven applications.",
  },
  {
    title: "Computer Science & Engineering – Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combines computer science fundamentals with data analytics, statistics and data science applications.",
  },
  {
    title: "Computer Science & Engineering – Cyber Security",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers network security, secure software development and information security practices.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers software development, information systems, databases, networking and digital technologies.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Introduces electronics, communication systems, embedded systems and signal processing.",
  },
  {
    title: "Electrical & Electronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers electrical systems, power systems, control systems and electrical machines.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Introduces mechanical design, manufacturing, thermal engineering and industrial applications.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers structural engineering, construction, surveying and infrastructure development.",
  },
  {
    title: "Aeronautical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Introduces aerodynamics, aircraft systems, propulsion and aerospace engineering.",
  },
  {
    title: "Biotechnology",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combines engineering principles with biological sciences and biotechnology applications.",
  },
  {
    title: "Mechatronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Integrates mechanical engineering, electronics, automation, robotics and control systems.",
  },
  {
    title: "Robotics & Artificial Intelligence",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Introduces robotics, automation, sensors, control systems and intelligent machines.",
  },
];

const eligibility = [
  "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority.",
  "Candidates seeking B.E. admission generally need to complete 10+2 / PUC or an equivalent qualification with the required subjects.",
  "Eligible candidates may apply through KCET / KEA counselling if the college and course participate in that admission process.",
  "COMEDK UGET may be an option where the college and programme are included in the applicable admission process.",
  "Any management admission route is subject to the college's current admission policy and applicable regulations.",
  "Minimum marks, subject combinations and entrance requirements depend on the course and admission category.",
];

const feeRows: FeeRow[] = [
  {
    category: "KEA / State Quota",
    course: "B.E. programmes",
    tuition: "Verify official fee",
    college: "Verify official fee",
    university: "Verify official fee",
    total: "Confirm with KEA",
  },
  {
    category: "Other Admission Categories",
    course: "Applicable programmes",
    tuition: "Contact college",
    college: "Contact college",
    university: "Verify official fee",
    total: "Confirm with college",
  },
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card, if applicable",
  "KEA / COMEDK Allotment Letter, if applicable",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Income / Caste Certificate, if applicable",
  "Aadhaar Card or accepted identity proof",
  "Passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "admission", label: "Admission", icon: "GraduationCap" },
  { id: "courses", label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility", label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements", label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact", label: "Contact", icon: "Phone" },
  { id: "reviews", label: "Reviews", icon: "Star" },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "cmr-institute-of-technology": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/10.webp";

const collegeLogo = "/images/Engg-collegs/logo/10.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore artificial intelligence, machine learning, intelligent systems and data-driven applications. Confirm current course availability with the college.",
  },
  {
    title: "Computer Science & Engineering – Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn computer science fundamentals, data analytics, statistics and data processing techniques. Confirm the current programme title before applying.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Develop knowledge of software development, information systems, databases, networking and digital technologies.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore electronics, communication systems, digital technologies, embedded systems and signal processing.",
  },
  {
    title: "Electrical & Electronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study electrical circuits, power systems, electrical machines, control systems and electronics.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn mechanical design, manufacturing, thermal engineering, materials and industrial applications.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore structural engineering, construction, surveying, transportation and infrastructure development.",
  },
];

const eligibility: string[] = [
  "Candidates must satisfy the current eligibility requirements prescribed by the relevant admission authority and applicable regulations.",
  "B.E. applicants generally need to complete 10+2 / PUC or an equivalent qualification with the prescribed subjects.",
  "Eligible candidates may apply through KCET / KEA counselling, subject to the current admission rules.",
  "COMEDK UGET may be an admission route where applicable for the programme and seat category.",
  "Other admission categories, including management seats, are subject to the college's current policies and applicable regulations.",
  "Required subjects, minimum marks, entrance examinations and document requirements may vary by category.",
];

const feeRows: FeeRow[] = [
  {
    category: "KEA / State Quota",
    course: "B.E. Programmes",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
  {
    category: "COMEDK",
    course: "B.E. Programmes",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
  {
    category: "Management",
    course: "B.E. Programmes",
    tuition: "Contact college",
    college: "Contact college",
    university: "Confirm officially",
    total: "Contact college",
  },
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card, if applicable",
  "KEA / COMEDK Allotment Letter, if applicable",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Income / Caste Certificate, if applicable",
  "Aadhaar Card or accepted identity proof",
  "Recent passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  {
    id: "admission",
    label: "Admission",
    icon: "GraduationCap",
  },
  {
    id: "courses",
    label: "Courses & Fees",
    icon: "Building2",
  },
  {
    id: "eligibility",
    label: "Eligibility & Exams",
    icon: "CheckCircle2",
  },
  {
    id: "placements",
    label: "Placements",
    icon: "BriefcaseBusiness",
  },
  {
    id: "contact",
    label: "Contact",
    icon: "Phone",
  },
  {
    id: "reviews",
    label: "Reviews",
    icon: "Star",
  },
];

const admissionSteps = [
  {
    number: "01",
    title: "Choose Course",
    description:
      "Explore the available engineering programmes and select a course that suits your interests and career goals.",
  },
  {
    number: "02",
    title: "Check Eligibility",
    description:
      "Review the academic qualifications, entrance examination requirements and applicable admission rules.",
  },
  {
    number: "03",
    title: "Counselling",
    description:
      "Understand the relevant KCET / KEA, COMEDK or other applicable admission process.",
  },
  {
    number: "04",
    title: "Complete Admission",
    description:
      "Submit the required documents and complete the applicable admission formalities.",
  },
];

const careerSupport = [
  "Technical skill development",
  "Resume and interview preparation",
  "Industry-oriented projects",
  "Internship guidance",
  "Soft skill development",
  "Career counselling",
];

const consultancyServices = [
  "Course & Career Guidance",
  "College Admission Counselling",
  "Engineering Admission Assistance",
  "KCET / COMEDK Guidance",
  "Eligibility & Admission Guidance",
  "Fee & Scholarship Guidance",
  "Document Verification Assistance",
  "Admission Process Support",
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs, admissionSteps, careerSupport, consultancyServices };
})(),
  "cmr-university": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/33.webp";

const collegeLogo = "/images/Engg-collegs/logo/33.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Study programming, algorithms, databases, software development and modern computing technologies.",
  },
  {
    title: "Computer Science & Engineering – AI & ML",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Explore artificial intelligence, machine learning, intelligent applications and data-driven systems.",
  },
  {
    title: "Computer Science & Engineering – Data Science",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Learn computing fundamentals, data analytics, statistics and practical data science techniques.",
  },
  {
    title: "Information Technology",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Develop knowledge of information systems, programming, databases, networking and software technologies.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Explore electronics, communication systems, embedded technologies and digital signal processing.",
  },
  {
    title: "Computer Science & Technology",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Build a foundation in computer systems, programming, software engineering and emerging technologies.",
  },
  {
    title: "Computer Science & Engineering",
    duration: "2 Years",
    type: "M.Tech",
    description:
      "Develop advanced knowledge in computer science, software systems and specialised technical subjects.",
  },
  {
    title: "Artificial Intelligence",
    duration: "2 Years",
    type: "M.Tech",
    description:
      "Explore advanced AI concepts, intelligent systems and machine-learning applications.",
  },
  {
    title: "VLSI Design & Semiconductor Technology",
    duration: "2 Years",
    type: "M.Tech",
    description:
      "Study semiconductor technologies, integrated circuit design and advanced VLSI systems.",
  },
];

const eligibility = [
  "Candidates must meet the current eligibility criteria for their selected CMR University programme.",
  "Applicants for B.Tech programmes generally need to complete 10+2 / PUC or an equivalent qualification with the prescribed subjects.",
  "Candidates applying through Karnataka CET must follow the applicable KEA eligibility and counselling rules.",
  "Other recognised entrance examinations and admission routes may be available depending on the programme.",
  "Admission through other categories is subject to the university's current admission policy and applicable regulations.",
  "Minimum marks, subject combinations, entrance requirements and document requirements can vary by programme.",
];

const feeRows: FeeRow[] = [
  {
    category: "Regular admission",
    course: "B.Tech",
    tuition: "Confirm with university",
    college: "Confirm with university",
    university: "Confirm with university",
    total: "Contact admissions",
  },
  {
    category: "Regular admission",
    course: "M.Tech",
    tuition: "Confirm with university",
    college: "Confirm with university",
    university: "Confirm with university",
    total: "Contact admissions",
  },
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "Entrance examination scorecard, if applicable",
  "Counselling / allotment letter, if applicable",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Caste / Income Certificate, if applicable",
  "Aadhaar Card or accepted identity proof",
  "Recent passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "admission", label: "Admission", icon: "GraduationCap" },
  { id: "courses", label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility", label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements", label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact", label: "Contact", icon: "Phone" },
  { id: "reviews", label: "Reviews", icon: "Star" },
];

const admissionSteps = [
  {
    number: "01",
    title: "Choose Course",
    description:
      "Select a programme and specialisation that match your academic interests and career goals.",
  },
  {
    number: "02",
    title: "Check Eligibility",
    description:
      "Review the programme-specific academic requirements and accepted entrance examinations.",
  },
  {
    number: "03",
    title: "Apply for Admission",
    description:
      "Complete the university application and follow the applicable entrance or counselling process.",
  },
  {
    number: "04",
    title: "Complete Admission",
    description:
      "Submit the required documents and confirm the applicable fee directly with the university.",
  },
];

const careerSupport = [
  "Technical skill development",
  "Resume and interview preparation",
  "Industry-oriented projects",
  "Internship guidance",
  "Soft skill development",
  "Career counselling",
];

const consultancyServices = [
  "Course & Career Guidance",
  "College Admission Counselling",
  "Engineering Admission Assistance",
  "KCET / Entrance Exam Guidance",
  "Eligibility & Admission Guidance",
  "Fee & Scholarship Guidance",
  "Document Verification Assistance",
  "Admission Process Support",
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs, admissionSteps, careerSupport, consultancyServices };
})(),
  "dayananda-sagar-academy-of-technology-management": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/12.webp";

const collegeLogo = "/images/Engg-collegs/logo/12.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Introduces artificial intelligence, machine learning, intelligent systems and data-driven applications.",
  },
  {
    title: "Computer Science & Engineering – Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combines computer science fundamentals with data analytics, statistics and practical data science applications.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers software development, information systems, databases, networking and digital technologies.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers electronics, communication systems, embedded systems, digital technologies and signal processing.",
  },
  {
    title: "Electrical & Electronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Introduces electrical systems, power systems, control systems, electrical machines and electronics.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers mechanical design, manufacturing, thermal engineering, materials and industrial applications.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers structural engineering, construction, transportation, surveying and infrastructure development.",
  },
];

const eligibility: string[] = [
  "Candidates must meet the eligibility requirements prescribed by the applicable admission authority and current regulations.",
  "Applicants for B.E. programmes generally need to complete 10+2 / PUC or an equivalent qualification with the required subjects.",
  "Eligible candidates may apply through the applicable KCET / KEA counselling process.",
  "Candidates may also be eligible to apply through COMEDK UGET, subject to the current admission rules.",
  "Management quota admission, where available, is subject to the institute's current policies and applicable regulations.",
  "Required subjects, minimum qualifying marks and entrance examination requirements can vary by admission category.",
];

const feeRows: FeeRow[] = [
  {
    category: "KCET / KEA",
    course: "B.E. programmes",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
  {
    category: "COMEDK",
    course: "B.E. programmes",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
  {
    category: "Management",
    course: "B.E. programmes",
    tuition: "Contact institute",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Contact institute",
  },
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card, if applicable",
  "KEA / COMEDK Allotment Letter, if applicable",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Income / Caste Certificate, if applicable",
  "Aadhaar Card or valid identity proof",
  "Passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "admission", label: "Admission", icon: "GraduationCap" },
  { id: "courses", label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility", label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements", label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact", label: "Contact", icon: "Phone" },
  { id: "reviews", label: "Reviews", icon: "Star" },
];

const admissionSteps = [
  {
    number: "01",
    title: "Choose Course",
    description:
      "Select a programme based on your interests, eligibility and career goals.",
  },
  {
    number: "02",
    title: "Check Eligibility",
    description:
      "Verify the academic qualifications and entrance requirements for your category.",
  },
  {
    number: "03",
    title: "Counselling",
    description:
      "Review the applicable KCET, COMEDK or other recognised admission route.",
  },
  {
    number: "04",
    title: "Complete Admission",
    description:
      "Submit the required documents and complete the applicable admission formalities.",
  },
];

const careerSupport = [
  "Technical skill development",
  "Resume and interview preparation",
  "Industry-oriented projects",
  "Internship guidance",
  "Soft skill development",
  "Career counselling",
];

const consultancyServices = [
  "Course & Career Guidance",
  "College Admission Counselling",
  "Engineering Admission Assistance",
  "KCET / COMEDK Guidance",
  "Eligibility & Admission Guidance",
  "Fee & Scholarship Guidance",
  "Document Verification Assistance",
  "Admission Process Support",
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs, admissionSteps, careerSupport, consultancyServices };
})(),
  "dayananda-sagar-college-of-engineering": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/13.webp";

const collegeLogo = "/images/Engg-collegs/logo/13.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore artificial intelligence, machine learning, intelligent systems and data-driven applications.",
  },
  {
    title: "Computer Science & Engineering – Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn computer science fundamentals, data analytics, statistics, machine learning and data science applications.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Develop knowledge of programming, information systems, databases, networking and software development.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study electronic circuits, communication systems, embedded systems, signal processing and digital technologies.",
  },
  {
    title: "Electrical & Electronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore electrical machines, power systems, electronics, control systems and energy technologies.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn mechanical design, manufacturing, thermal engineering, materials and industrial production.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study structural engineering, construction, surveying, transportation and infrastructure development.",
  },
  {
    title: "Aeronautical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore aerodynamics, aircraft structures, propulsion and aviation engineering fundamentals.",
  },
  {
    title: "Biotechnology",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combine engineering and biological sciences through biotechnology, laboratory learning and industrial applications.",
  },
  {
    title: "Chemical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study chemical processes, process engineering, industrial production and related engineering principles.",
  },
  {
    title: "Medical Electronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore electronics and instrumentation used in healthcare technologies, medical devices and biomedical applications.",
  },
];

const eligibility = [
  "Candidates must meet the current eligibility requirements prescribed by the applicable admission authority.",
  "Applicants for B.E. programmes generally need to complete 10+2 / PUC or an equivalent qualification with the prescribed subjects.",
  "Eligible candidates may apply through KCET / KEA counselling, subject to the current rules.",
  "Eligible candidates may also apply through COMEDK UGET, where applicable.",
  "Other admission categories are subject to the institute's current admission policy and applicable regulations.",
  "Required subjects, minimum marks, entrance examinations and eligibility conditions can vary by admission category.",
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card, if applicable",
  "KEA / COMEDK Allotment Letter, if applicable",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Income / Caste Certificate, if applicable",
  "Aadhaar Card or accepted identity proof",
  "Passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "admission", label: "Admission", icon: "GraduationCap" },
  { id: "courses", label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility", label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements", label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact", label: "Contact", icon: "Phone" },
  { id: "reviews", label: "Reviews", icon: "Star" },
];

const admissionSteps = [
  {
    number: "01",
    title: "Choose Your Course",
    description:
      "Explore engineering programmes that match your interests and career goals.",
  },
  {
    number: "02",
    title: "Check Eligibility",
    description:
      "Review academic requirements and the applicable entrance examination.",
  },
  {
    number: "03",
    title: "Attend Counselling",
    description:
      "Understand the relevant KCET / KEA, COMEDK or other applicable admission process.",
  },
  {
    number: "04",
    title: "Complete Admission",
    description:
      "Submit the required documents and complete the official admission formalities.",
  },
];

const placementSupport = [
  "Technical skill development",
  "Resume and interview preparation",
  "Industry-oriented projects",
  "Internship guidance",
  "Soft skill development",
  "Career counselling",
];

const consultancyServices = [
  "Course & Career Guidance",
  "College Admission Counselling",
  "Engineering Admission Assistance",
  "KCET / COMEDK Guidance",
  "Eligibility & Admission Guidance",
  "Fee & Scholarship Guidance",
  "Document Verification Assistance",
  "Admission Process Support",
];
return { collegeImage, collegeLogo, courses, eligibility, requiredDocuments, tabs, admissionSteps, placementSupport, consultancyServices };
})(),
  "east-point-college-of-engineering-and-technology": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/14.webp";

const collegeLogo = "/images/Engg-collegs/logo/14.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Develop knowledge of programming, algorithms, databases, software engineering, computer networks and computing systems.",
  },
  {
    title: "Computer Science & Engineering – AI & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore artificial intelligence, machine learning, intelligent systems and practical applications of data-driven technologies.",
  },
  {
    title: "Computer Science & Engineering – Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study computing fundamentals, data analysis, statistics and data-driven problem-solving techniques.",
  },
  {
    title: "Computer Science – IoT, Cyber Security & Blockchain",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn about connected devices, cybersecurity principles, blockchain technology and secure computing systems.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Build skills in software development, information systems, databases, programming and digital technologies.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study electronic circuits, communication systems, signal processing, embedded systems and related technologies.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore mechanical design, manufacturing, materials, thermal engineering and industrial applications.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn about structural engineering, construction, infrastructure, surveying and civil engineering practices.",
  },
];

const eligibility = [
  "Candidates must meet the eligibility criteria prescribed by the applicable admission authority, university and Government of Karnataka.",
  "Applicants should have passed 10+2 / PUC or an equivalent recognised qualification.",
  "Physics and Mathematics are compulsory subjects for B.E. admission, along with an accepted optional subject as prescribed by the current rules.",
  "The required qualifying marks can vary by admission category and applicable regulations.",
  "Eligible candidates may apply through KCET / KEA counselling, subject to the current admission rules.",
  "COMEDK UGET or other applicable admission routes may be available, depending on the programme and current regulations.",
  "Diploma holders may be eligible for lateral-entry admission if they meet the prescribed requirements.",
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card, if applicable",
  "KEA / COMEDK Allotment Letter, if applicable",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Income / Caste Certificate, if applicable",
  "Aadhaar Card or accepted identity proof",
  "Passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "admission", label: "Admission", icon: "GraduationCap" },
  { id: "courses", label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility", label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements", label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact", label: "Contact", icon: "Phone" },
  { id: "reviews", label: "Reviews", icon: "Star" },
];

const admissionSteps = [
  {
    number: "01",
    title: "Choose a Course",
    description:
      "Compare the available engineering programmes with your interests and career goals.",
  },
  {
    number: "02",
    title: "Check Eligibility",
    description:
      "Review academic qualifications, entrance examinations and admission requirements.",
  },
  {
    number: "03",
    title: "Complete Counselling",
    description:
      "Follow the relevant KCET / KEA, COMEDK or other applicable admission process.",
  },
  {
    number: "04",
    title: "Confirm Admission",
    description:
      "Complete document verification and the applicable admission formalities.",
  },
];

const careerSupport = [
  "Technical skill development",
  "Resume and interview preparation",
  "Industry-oriented projects",
  "Internship guidance",
  "Communication and soft skills",
  "Career counselling",
];

const consultancyServices = [
  "Course & Career Guidance",
  "College Admission Counselling",
  "Engineering Admission Assistance",
  "KCET / COMEDK Guidance",
  "Eligibility & Admission Guidance",
  "Fee & Scholarship Guidance",
  "Document Verification Assistance",
  "Admission Process Support",
];
return { collegeImage, collegeLogo, courses, eligibility, requiredDocuments, tabs, admissionSteps, careerSupport, consultancyServices };
})(),
  "east-west-institute-of-technology": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/15.webp";

const collegeLogo = "/images/Engg-collegs/logo/15.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on software development, information systems, databases, web technologies and digital solutions.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers electronics, communication systems, embedded systems, signal processing and digital technologies.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on mechanical design, manufacturing, thermal engineering, materials and industrial applications.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers structural engineering, construction, transportation, surveying and infrastructure development.",
  },
  {
    title: "Electrical & Electronics Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers electrical machines, power systems, electronics, control systems and electrical technologies.",
  },
  {
    title: "Artificial Intelligence & Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combines computer science, statistics, data analytics and machine learning for data-driven applications.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on intelligent systems, machine learning, AI programming and practical AI applications.",
  },
  {
    title: "Computer Science — IoT, Cybersecurity & Blockchain",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Introduces connected devices, network security, cybersecurity principles and blockchain technologies.",
  },
  {
    title: "Computer Science — Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combines core computer science subjects with artificial intelligence and machine learning applications.",
  },
  {
    title: "Electronics & Computer Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Bridges electronics and computing through digital systems, computer architecture and electronic technologies.",
  },
];

const eligibility: string[] = [
  "Candidates must satisfy the eligibility requirements prescribed by the institute and applicable admission authority.",
  "B.E. applicants should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
  "Eligible Karnataka candidates may apply through the applicable KCET / KEA counselling process.",
  "Candidates may also apply through COMEDK UGET where applicable.",
  "Management quota admission may be available subject to current institute rules and applicable regulations.",
  "Minimum qualifying marks, subject combinations and entrance requirements vary by admission category. Confirm the latest rules before applying.",
];

const feeRows: FeeRow[] = [
  {
    category: "KCET / KEA",
    course: "B.E. Programmes",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
  {
    category: "COMEDK",
    course: "B.E. Programmes",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
  {
    category: "Management Quota",
    course: "B.E. Programmes",
    tuition: "Contact institute",
    college: "Contact institute",
    university: "Confirm officially",
    total: "Contact institute",
  },
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card, if applicable",
  "KEA / COMEDK Allotment Letter, if applicable",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Income / Caste Certificate, if applicable",
  "Aadhaar Card or accepted identity proof",
  "Passport-size photographs",
];

const tabs = [
  { id: "admission" as Tab, label: "Admission", icon: "GraduationCap" },
  { id: "courses" as Tab, label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility" as Tab, label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements" as Tab, label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact" as Tab, label: "Contact", icon: "Phone" },
  { id: "reviews" as Tab, label: "Reviews", icon: "Star" },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "jss-academy-of-technical-education": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/16.webp";

const collegeLogo = "/images/Engg-collegs/logo/16.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on software development, information systems, databases, networking and digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, power systems, electrical machines, electronics and control systems.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers mechanical design, manufacturing, thermal engineering, materials and production technologies.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, surveying and infrastructure development.",
    },
    {
        title: "Industrial Engineering & Management",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering, operations, production planning, quality management and industrial systems.",
    },
    {
        title: "Electronics & Instrumentation Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on instrumentation, measurement systems, industrial automation, sensors and control technologies.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "Eligible Karnataka candidates may participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission, where available, is subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements may vary by admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Quota",
        course: "B.E.",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Verify latest fee",
    },
    {
        category: "COMEDK / Other Categories",
        course: "B.E.",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Verify latest fee",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card, where applicable",
    "KEA / COMEDK Allotment Letter, where applicable",
    "Transfer Certificate",
    "Study Certificate, where required",
    "Migration Certificate, where applicable",
    "Income / Caste Certificate, where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
];

const tabs = [
    { id: "admission" as Tab, label: "Admission", icon: "GraduationCap" },
    { id: "courses" as Tab, label: "Courses & Fees", icon: "Building2" },
    { id: "eligibility" as Tab, label: "Eligibility & Exams", icon: "CheckCircle2" },
    { id: "placements" as Tab, label: "Placements", icon: "BriefcaseBusiness" },
    { id: "contact" as Tab, label: "Contact", icon: "Phone" },
    { id: "reviews" as Tab, label: "Reviews", icon: "Star" },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "ms-engineering-college": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/17.webp";

const collegeLogo = "/images/Engg-collegs/logo/17.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers programming, data structures, algorithms, databases, software engineering, computer networks and modern computing technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on artificial intelligence, machine learning, intelligent systems, predictive models and practical technology applications.",
  },
  {
    title: "Computer Science & Engineering – Data Science",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Combines computer science fundamentals with data analysis, statistics, data management and machine learning applications.",
  },
  {
    title: "Computer Science & Engineering – Cyber Security",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Introduces network security, secure software development, information security, threat analysis and cybersecurity practices.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers software development, information systems, databases, programming, networking and digital technology.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Focuses on electronic circuits, communication systems, embedded technologies, digital electronics and signal processing.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers mechanical design, manufacturing, thermal engineering, materials, production processes and industrial applications.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Covers structural engineering, construction, surveying, transportation, environmental engineering and infrastructure development.",
  },
];

const eligibility: string[] = [
  "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
  "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
  "Eligible Karnataka candidates may apply through the applicable KCET / KEA counselling process.",
  "Candidates may also seek admission through COMEDK UGET where applicable.",
  "Management quota admission, if available, is subject to the college's current admission rules and applicable regulations.",
  "Minimum qualifying marks, subject combinations and entrance requirements may vary according to the admission category.",
];

const feeRows: FeeRow[] = [
  {
    category: "KEA / State Quota",
    course: "B.E.",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
  {
    category: "PG Admission",
    course: "M.Tech",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "KCET / COMEDK Rank Card, if applicable",
  "KEA / COMEDK Allotment Letter, if applicable",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, where applicable",
  "Income / Caste Certificate, where applicable",
  "Aadhaar Card",
  "Passport-size photographs",
];

const tabs = [
  { id: "admission" as Tab, label: "Admission", icon: "GraduationCap" },
  { id: "courses" as Tab, label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility" as Tab, label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements" as Tab, label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact" as Tab, label: "Contact", icon: "Phone" },
  { id: "reviews" as Tab, label: "Reviews", icon: "Star" },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "ms-ramaiah-institute-of-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/18.webp";

const collegeLogo = "/images/Engg-collegs/logo/18.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on computer science, artificial intelligence, machine learning, intelligent systems and data-driven applications.",
    },
    {
        title: "Computer Science & Engineering (Cyber Security)",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Introduces secure software development, network security, cybersecurity principles and information protection.",
    },
    {
        title: "Artificial Intelligence & Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines artificial intelligence, data analysis, machine learning and statistical methods for data-driven problem solving.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers software development, information systems, databases, networking and modern computing technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers electronic circuits, communication systems, signal processing, embedded systems and digital technologies.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical machines, power systems, electronics, control systems and electrical engineering applications.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers mechanical design, manufacturing, thermal engineering, materials and industrial engineering applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Introduces structural engineering, construction, transportation, environmental engineering and infrastructure development.",
    },
    {
        title: "Aerospace Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers the fundamentals of aerodynamics, aircraft structures, propulsion and aerospace engineering systems.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles and biological sciences with laboratory, research and biotechnology applications.",
    },
    {
        title: "Chemical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers chemical processes, process design, thermodynamics, mass transfer and industrial process engineering.",
    },
    {
        title: "Electronics & Instrumentation Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on measurement systems, sensors, instrumentation, process control and electronic systems.",
    },
    {
        title: "Electronics & Telecommunication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers communication networks, electronic systems, signal processing and telecommunication technologies.",
    },
    {
        title: "Industrial Engineering & Management",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering, operations, production systems, quality management and industrial decision-making.",
    },
    {
        title: "Medical Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines electronics and engineering principles with medical instruments, biomedical systems and healthcare technology.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the current MSRIT admission requirements and applicable regulatory guidelines.",
    "B.E. applicants should have passed 10+2 / PUC or an equivalent qualifying examination.",
    "Physics and Mathematics are compulsory subjects; the additional subject requirements must be checked in the current admission notification.",
    "KEA and COMEDK UGET are listed among the entrance routes for undergraduate engineering admissions.",
    "The applicable admission route depends on the candidate's category and the current counselling rules.",
    "Minimum marks, subject combinations, seat availability and document requirements should be verified before applying.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "COMEDK UGET",
        course: "B.E. programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card, if applicable",
    "KEA / COMEDK Allotment Letter, if applicable",
    "Transfer Certificate",
    "Study Certificate, if required",
    "Migration Certificate, if applicable",
    "Income / Caste Certificate, if applicable",
    "Aadhaar Card or valid identity proof",
    "Passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
    {
        id: "admission",
        label: "Admission",
        icon: "GraduationCap",
    },
    {
        id: "courses",
        label: "Courses & Fees",
        icon: "Building2",
    },
    {
        id: "eligibility",
        label: "Eligibility & Exams",
        icon: "CheckCircle2",
    },
    {
        id: "placements",
        label: "Placements",
        icon: "BriefcaseBusiness",
    },
    {
        id: "contact",
        label: "Contact",
        icon: "Phone",
    },
    {
        id: "reviews",
        label: "Reviews",
        icon: "Star",
    },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "ms-ramaiah-university-of-applied-sciences": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/34.webp";

const collegeLogo = "/images/Engg-collegs/logo/34.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Covers programming, algorithms, software development, databases, computer networks and modern computing technologies.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Focuses on artificial intelligence, machine learning, intelligent systems and data-driven computing applications.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Covers information systems, software engineering, programming, databases and modern digital technologies.",
  },
  {
    title: "Aerospace Engineering",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Introduces aerospace systems, aerodynamics, aircraft structures, propulsion and aerospace engineering principles.",
  },
  {
    title: "Automotive Engineering",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Focuses on vehicle engineering, automotive systems, mechanical design, vehicle dynamics and mobility technologies.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Covers structural engineering, construction, geotechnical engineering, transportation and infrastructure development.",
  },
  {
    title: "Electrical & Electronics Engineering",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Explores electrical systems, electrical machines, power systems, electronics and control engineering.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Covers electronic circuits, communication systems, signal processing, embedded systems and digital technologies.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Focuses on mechanical design, manufacturing, materials, thermal engineering and industrial applications.",
  },
  {
    title: "Mathematics & Computing",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Combines mathematical foundations, computational methods, algorithms and computing applications.",
  },
  {
    title: "Robotics Engineering",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Introduces robotics, automation, sensors, control systems, mechanical systems and intelligent machines.",
  },
  {
    title: "Electronic Engineering (VLSI Design & Technology)",
    duration: "4 Years",
    type: "B.Tech.",
    description:
      "Focuses on electronic engineering, semiconductor devices, integrated circuits and VLSI design technologies.",
  },
];

const eligibility: string[] = [
  "Candidates must satisfy the eligibility criteria published by MSRUAS for the selected programme and admission year.",
  "Candidates seeking B.Tech. admission should have completed 10+2 / PUC or an equivalent qualification with the prescribed subjects.",
  "Required subjects, qualifying marks and other academic conditions must be checked against the latest university admission notification.",
  "Candidates should check the current RUAS-AT requirements and any recognised alternative admission route specified by the university.",
  "Admission is subject to programme availability, eligibility verification, applicable selection procedures and university regulations.",
  "Candidates should confirm the current admission process directly with the MSRUAS Directorate of Admissions before applying.",
];

const feeRows: FeeRow[] = [
  {
    category: "Undergraduate",
    course: "B.Tech. Programmes",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
  {
    category: "Postgraduate",
    course: "M.Tech. Programmes",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "Entrance Test Score Card, if applicable",
  "Application / Admission Documents",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Income / Caste Certificate, if applicable",
  "Aadhaar Card or accepted identity proof",
  "Passport-size photographs",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "admission", label: "Admission", icon: "GraduationCap" },
  { id: "courses", label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility", label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements", label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact", label: "Contact", icon: "Phone" },
  { id: "reviews", label: "Reviews", icon: "Star" },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "presidency-university": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/32.webp";

const collegeLogo = "/images/Engg-collegs/logo/32.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Develop foundations in programming, software development, algorithms, databases and modern computing technologies.",
  },
  {
    title: "Information Science & Engineering",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Explore information systems, programming, databases, software engineering and digital technology applications.",
  },
  {
    title: "Information Science & Technology",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Build technical knowledge in computing, information technology, software systems and related applications.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.Tech specialization",
    description:
      "Explore AI concepts, machine learning techniques, intelligent systems and data-driven applications. Confirm the current programme title and availability with the university.",
  },
  {
    title: "Civil Engineering",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Study structural engineering, construction, infrastructure, surveying and civil engineering principles.",
  },
  {
    title: "Electrical & Electronics Engineering",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Learn about electrical systems, electronics, power systems, electrical machines and control applications.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Study electronic circuits, communication systems, signal processing and related engineering applications.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Explore mechanical design, manufacturing, materials, thermal engineering and industrial applications.",
  },
  {
    title: "Petroleum Engineering",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Study engineering principles related to petroleum resources, production systems and the energy sector.",
  },
  {
    title: "VLSI",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Explore integrated circuit design, semiconductor technology and very-large-scale integration systems.",
  },
  {
    title: "Aerospace Engineering",
    duration: "4 Years",
    type: "B.Tech",
    description:
      "Explore aerospace engineering principles, aircraft systems and related design and analysis concepts. Confirm current availability before applying.",
  },
  {
    title: "Embedded Systems & VLSI",
    duration: "2 Years",
    type: "M.Tech",
    description:
      "An advanced programme focused on embedded systems, semiconductor technologies and VLSI design.",
  },
  {
    title: "Building & Construction Technology",
    duration: "2 Years",
    type: "M.Tech",
    description:
      "Explore advanced construction technology, building systems and engineering practices.",
  },
  {
    title: "Automotive Technology",
    duration: "2 Years",
    type: "M.Tech",
    description:
      "Study advanced automotive engineering concepts and technologies. Confirm the current programme intake with the university.",
  },
];

const eligibility = [
  "Applicants must meet the current academic eligibility criteria for their selected programme.",
  "B.Tech applicants should have completed 10+2 / PUC or an equivalent recognised qualification with the required subjects.",
  "Required subjects, minimum marks and entrance examination conditions vary by programme and admission category.",
  "Entrance examination scores may be required as specified in the university's current admission guidelines.",
  "Candidates should confirm whether the university's entrance assessment or other accepted entrance examinations apply to their selected programme.",
  "Eligibility, reservations, document requirements and deadlines should be checked against the official 2026–27 admission notification.",
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "Entrance examination scorecard, if applicable",
  "Transfer Certificate",
  "Study Certificate, if required",
  "Migration Certificate, if applicable",
  "Identity proof",
  "Passport-size photographs",
  "Category or income certificate, if applicable",
  "Other documents specified by the university",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "admission", label: "Admission", icon: "GraduationCap" },
  { id: "courses", label: "Courses & Fees", icon: "Building2" },
  { id: "eligibility", label: "Eligibility & Exams", icon: "CheckCircle2" },
  { id: "placements", label: "Placements", icon: "BriefcaseBusiness" },
  { id: "contact", label: "Contact", icon: "Phone" },
  { id: "reviews", label: "Reviews", icon: "Star" },
];

const admissionSteps = [
  {
    number: "01",
    title: "Choose Course",
    description:
      "Select an engineering programme based on your interests and career goals.",
  },
  {
    number: "02",
    title: "Check Eligibility",
    description:
      "Review the academic qualifications and entrance requirements for your chosen programme.",
  },
  {
    number: "03",
    title: "Apply Online",
    description:
      "Complete the application through the university's official admissions portal.",
  },
  {
    number: "04",
    title: "Complete Admission",
    description:
      "Follow the university's instructions for assessment, document verification and enrolment.",
  },
];

const careerSupport = [
  "Technical skill development",
  "Resume and interview preparation",
  "Industry-oriented projects",
  "Internship guidance",
  "Professional skill development",
  "Career counselling",
];

const consultancyServices = [
  "Course & Career Guidance",
  "College Admission Counselling",
  "Engineering Admission Assistance",
  "Entrance Exam Guidance",
  "Eligibility & Admission Guidance",
  "Fee & Scholarship Guidance",
  "Document Verification Assistance",
  "Admission Process Support",
];
return { collegeImage, collegeLogo, courses, eligibility, requiredDocuments, tabs, admissionSteps, careerSupport, consultancyServices };
})(),
  "raja-rajeswari-college-of-engineering": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/21.webp";

const collegeLogo = "/images/Engg-collegs/logo/21.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Robotics & Automation",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Introduces robotics, automation, control systems, sensors, intelligent machines and modern manufacturing technologies.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "Eligible Karnataka candidates may participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the college's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "COMEDK UGET",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card, if applicable",
    "KEA / COMEDK Allotment Letter, if applicable",
    "Transfer Certificate",
    "Study Certificate, if required",
    "Migration Certificate, where applicable",
    "Income / Caste Certificate, where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "ramaiah-university-college-of-engineering": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/39.webp";

const collegeLogo = "/images/Engg-collegs/logo/39.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Fee",
        course: "B.E.",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Other Admission Categories",
        course: "Applicable Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card, if applicable",
    "KEA / COMEDK Allotment Letter, if applicable",
    "Transfer Certificate",
    "Study Certificate, if required",
    "Migration Certificate, where applicable",
    "Income / Caste Certificate, where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "reva-university": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/30.webp";

const collegeLogo = "/images/Engg-collegs/logo/30.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card, where applicable",
    "KEA / COMEDK Allotment Letter, where applicable",
    "Transfer Certificate",
    "Study Certificate, where applicable",
    "Migration Certificate, where applicable",
    "Income / Caste Certificate, where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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

const reviews = [
    {
        name: "Student Feedback",
        course: "Engineering Student",
        review:
            "Verified student feedback will be added here after confirmation.",
    },
    {
        name: "Parent Feedback",
        course: "Parent Review",
        review:
            "Verified parent feedback will be added here after confirmation.",
    },
    {
        name: "Student Feedback",
        course: "B.E. Aspirant",
        review:
            "Verified feedback about the admission process will be added here after confirmation.",
    },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs, reviews };
})(),
  "rns-institute-of-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/40.webp";

const collegeLogo = "/images/Engg-collegs/logo/40.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Fee",
        course: "B.E.",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Other Admission Categories",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card, where applicable",
    "KEA / COMEDK Allotment Letter, where applicable",
    "Transfer Certificate",
    "Study Certificate, where applicable",
    "Migration Certificate, where applicable",
    "Income / Caste Certificate, where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "rr-institute-of-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/20.webp";

const collegeLogo = "/images/Engg-collegs/logo/20.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Introduces artificial intelligence, machine learning, intelligent systems and data-driven computing applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security and IoT",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on computer science, cybersecurity concepts, connected devices, network security and Internet of Things applications.",
    },
    {
        title: "Computer Science & Technology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Builds knowledge of computing fundamentals, software development, databases, programming and emerging technologies.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers software development, information systems, databases, networking and digital technology applications.",
    },
    {
        title: "Electronics & Computer Science Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines electronics fundamentals with computer science, digital systems, programming and embedded technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers electronic circuits, communication systems, signal processing, embedded systems and digital technologies.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical machines, power systems, electrical circuits, control systems and electronics.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Includes structural engineering, construction, surveying, transportation, environmental engineering and infrastructure.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the institute and the applicable admission authority.",
    "For B.E. admission, candidates generally need to complete 10+2 / PUC or an equivalent qualification with Physics and Mathematics and an accepted additional subject.",
    "Candidates must meet the applicable minimum qualifying marks and subject requirements for their admission category.",
    "Eligible candidates may apply through the KCET / KEA counselling process, subject to the current admission rules.",
    "Candidates may also seek admission through COMEDK UGET, subject to the current admission notification and applicable rules.",
    "Management-category admission, if available, is subject to institute policy, seat availability and applicable regulations.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / KCET",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "COMEDK UGET",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Category",
        course: "B.E. Programmes",
        tuition: "Contact institute",
        college: "Contact institute",
        university: "Contact institute",
        total: "Contact institute",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card, if applicable",
    "KEA / COMEDK Allotment Letter, if applicable",
    "Transfer Certificate",
    "Study Certificate, if required",
    "Migration Certificate, if applicable",
    "Income / Caste Certificate, if applicable",
    "Aadhaar Card or accepted identity proof",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "rv-college-of-engineering": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/19.webp";

const collegeLogo = "/images/Engg-collegs/logo/19.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on software development, information systems, databases, networking and digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers electronics, communication systems, embedded systems, signal processing and related technologies.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, power systems, control systems, electrical machines and electronics.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers mechanical design, manufacturing, thermal engineering, materials and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Includes structural engineering, construction, transportation, surveying and infrastructure development.",
    },
    {
        title: "Aerospace Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Introduces aircraft and aerospace systems, aerodynamics, propulsion and aerospace structures.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications and laboratory techniques.",
    },
    {
        title: "Chemical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers chemical processes, process engineering, materials, industrial operations and process safety.",
    },
    {
        title: "Electronics & Instrumentation Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on measurement systems, sensors, instrumentation, automation and industrial control.",
    },
    {
        title: "Industrial Engineering & Management",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering, operations, manufacturing systems, quality management and productivity improvement.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, statistics and practical data science applications.",
    },
    {
        title: "Telecommunication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers communication networks, signal processing, wireless technologies and telecommunications systems.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the current eligibility requirements specified by RVCE and the applicable admission authority.",
    "Applicants for undergraduate engineering programmes should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "Candidates seeking admission through Karnataka counselling should check the current KEA eligibility and counselling rules.",
    "COMEDK UGET may be an admission route for eligible candidates, subject to the current admission notification.",
    "Other admission categories, including management quota, are subject to the college's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements may vary by programme and admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "COMEDK / Other Categories",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Entrance Exam Rank Card, if applicable",
    "KEA / COMEDK Allotment Letter, if applicable",
    "Transfer Certificate",
    "Study Certificate, if required",
    "Migration Certificate, if applicable",
    "Income / Caste Certificate, if applicable",
    "Aadhaar Card or valid ID proof",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "rv-institute-of-technology-and-management": (() => {
type Course = {
  title: string;
  duration: string;
  type: string;
  description: string;
};

type FeeRow = {
  category: string;
  course: string;
  tuition: string;
  college: string;
  university: string;
  total: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const collegeImage = "/images/Engg-collegs/35.webp";

const collegeLogo = "/images/Engg-collegs/logo/35.webp";

const courses: Course[] = [
  {
    title: "Computer Science & Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Study programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
  },
  {
    title: "Computer Science & Engineering – Artificial Intelligence & Machine Learning",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore artificial intelligence, machine learning, intelligent systems and data-driven applications.",
  },
  {
    title: "Electronics & Communication Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Learn electronics, communication systems, embedded systems, digital technologies and signal processing.",
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    type: "B.E.",
    description:
      "Explore mechanical design, manufacturing, thermal engineering, materials and industrial applications.",
  },
  {
    title: "Master of Computer Applications",
    duration: "2 Years",
    type: "MCA",
    description:
      "Develop computing knowledge in programming, software development, databases and application technologies.",
  },
];

const eligibility: string[] = [
  "Candidates must satisfy the current eligibility requirements prescribed by the institute, university and applicable admission authority.",
  "B.E. applicants should have completed 10+2 / PUC or an equivalent qualification with the required subjects and qualifying marks.",
  "Eligible candidates may apply through KCET / KEA counselling according to the current Karnataka admission rules.",
  "COMEDK UGET may be an applicable admission route for eligible candidates, subject to the current admission regulations.",
  "MCA applicants must satisfy the prescribed graduation, subject and entrance requirements for the programme.",
  "Eligibility, qualifying marks and entrance requirements may vary by programme and admission category.",
];

const feeRows: FeeRow[] = [
  {
    category: "KEA / State Quota",
    course: "B.E.",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
  {
    category: "COMEDK / Other Categories",
    course: "B.E.",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
  {
    category: "Postgraduate",
    course: "MCA",
    tuition: "Confirm officially",
    college: "Confirm officially",
    university: "Confirm officially",
    total: "Confirm officially",
  },
];

const requiredDocuments = [
  "10th / SSLC Marks Card",
  "12th / PUC Marks Card",
  "Entrance Exam Rank Card, where applicable",
  "KEA / COMEDK Allotment Letter, where applicable",
  "Transfer Certificate",
  "Study Certificate, where required",
  "Migration Certificate, where applicable",
  "Income / Caste Certificate, where applicable",
  "Aadhaar Card or accepted identity proof",
  "Passport-size photographs",
  "Graduation Marks Cards for MCA applicants",
  "Other documents required by the admission authority",
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  {
    id: "admission",
    label: "Admission",
    icon: "GraduationCap",
  },
  {
    id: "courses",
    label: "Courses & Fees",
    icon: "Building2",
  },
  {
    id: "eligibility",
    label: "Eligibility & Exams",
    icon: "CheckCircle2",
  },
  {
    id: "placements",
    label: "Placements",
    icon: "BriefcaseBusiness",
  },
  {
    id: "contact",
    label: "Contact",
    icon: "Phone",
  },
  {
    id: "reviews",
    label: "Reviews",
    icon: "Star",
  },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "rv-university": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/41.webp";

const collegeLogo = "/images/Engg-collegs/logo/41.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Explore programming, algorithms, databases, software engineering, computer networks and modern computing technologies. Confirm current programme availability with the university.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Learn about artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies. Confirm current programme availability with the university.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Explore computer science fundamentals, data analytics, machine learning, statistics and practical data science applications. Confirm the current specialisation with the university.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Learn about cybersecurity, network security, secure software development and information security practices. Confirm the current specialisation with the university.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Explore programming, software development, information systems, databases, networking and digital technologies. Confirm current programme availability with the university.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Study electronics, communication systems, embedded systems, digital technologies and signal processing. Confirm current programme availability with the university.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Explore electrical systems, power systems, control systems, electrical machines and energy technologies. Confirm current programme availability with the university.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Study mechanical design, manufacturing, thermal engineering, materials, production and industrial applications. Confirm current programme availability with the university.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Explore structural engineering, construction, transportation, environmental engineering and infrastructure development. Confirm current programme availability with the university.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Learn about aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies. Confirm current programme availability with the university.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Explore biological sciences, biotechnology applications, laboratory techniques and industrial processes. Confirm current programme availability with the university.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Study mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing. Confirm current programme availability with the university.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.Tech",
        description:
            "Explore robotics, automation, artificial intelligence, sensors, control systems and intelligent machines. Confirm current programme availability with the university.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by RV University and the applicable admission authorities.",
    "Candidates seeking undergraduate engineering admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "Applicants must meet the current academic eligibility and minimum qualifying marks specified for their selected programme.",
    "Entrance examination requirements may vary according to the programme and admission category.",
    "Candidates should confirm the applicable entrance examination, selection process and admission route directly with RV University.",
    "Management or other admission categories, where available, are subject to the university's current admission rules and applicable regulations.",
];

const feeRows: FeeRow[] = [
    {
        category: "Undergraduate",
        course: "Engineering programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Postgraduate",
        course: "Applicable PG programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "Applicable entrance examination scorecard",
    "Admission offer / allotment letter",
    "Transfer Certificate",
    "Study Certificate, where required",
    "Migration Certificate, where applicable",
    "Income / Caste Certificate, where applicable",
    "Aadhaar Card or accepted identity proof",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "sambhram-institute-of-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/24.webp";

const collegeLogo = "/images/Engg-collegs/logo/24.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card",
    "KEA / COMEDK Allotment Letter",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Income / Caste Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "sapthagiri-nps-university": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/25.webp";

const collegeLogo = "/images/Engg-collegs/logo/25.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card",
    "KEA / COMEDK Allotment Letter",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Income / Caste Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "sea-college-of-engineering-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/23.webp";

const collegeLogo = "/images/Engg-collegs/logo/23.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card",
    "KEA / COMEDK Allotment Letter",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Income / Caste Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "sir-m-visvesvaraya-institute-of-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/26.webp";

const collegeLogo = "/images/Engg-collegs/logo/26.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card, if applicable",
    "KEA / COMEDK Allotment Letter, if applicable",
    "Transfer Certificate",
    "Study Certificate, if required",
    "Migration Certificate, where applicable",
    "Income / Caste Certificate, where applicable",
    "Aadhaar Card or accepted identity proof",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "sjb-institute-of-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/22.webp";

const collegeLogo = "/images/Engg-collegs/logo/22.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card",
    "KEA / COMEDK Allotment Letter",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Income / Caste Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "sri-krishna-institute-of-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/27.webp";

const collegeLogo = "/images/Engg-collegs/logo/27.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card",
    "KEA / COMEDK Allotment Letter",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Income / Caste Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "sri-venkateshwara-college-of-engineering": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/28.webp";

const collegeLogo = "/images/Engg-collegs/logo/28.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card",
    "KEA / COMEDK Allotment Letter",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Income / Caste Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs };
})(),
  "t-john-institute-of-technology": (() => {
type Course = {
    title: string;
    duration: string;
    type: string;
    description: string;
};

type FeeRow = {
    category: string;
    course: string;
    tuition: string;
    college: string;
    university: string;
    total: string;
};

type Tab =
    | "admission"
    | "courses"
    | "eligibility"
    | "placements"
    | "contact"
    | "reviews";

const collegeImage = "/images/Engg-collegs/29.webp";

const collegeLogo = "/images/Engg-collegs/logo/29.webp";

const courses: Course[] = [
    {
        title: "Computer Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "A comprehensive programme covering programming, algorithms, databases, software engineering, computer networks and modern computing technologies.",
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on artificial intelligence, machine learning, intelligent systems, data-driven applications and emerging technologies.",
    },
    {
        title: "Computer Science & Engineering – Data Science",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines computer science fundamentals with data analytics, machine learning, statistics and practical data science applications.",
    },
    {
        title: "Computer Science & Engineering – Cyber Security",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers cybersecurity, network security, ethical hacking, secure software development and modern information security practices.",
    },
    {
        title: "Information Science & Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers programming, software development, information systems, databases, networking and modern digital technologies.",
    },
    {
        title: "Electronics & Communication Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides knowledge in electronics, communication systems, embedded systems, digital technologies and signal processing.",
    },
    {
        title: "Electrical & Electronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on electrical systems, electronics, power systems, control systems, electrical machines and modern energy technologies.",
    },
    {
        title: "Mechanical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on mechanical design, manufacturing, thermal engineering, materials, production and industrial applications.",
    },
    {
        title: "Civil Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Covers structural engineering, construction, transportation, environmental engineering, surveying and infrastructure development.",
    },
    {
        title: "Aeronautical Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Provides fundamentals of aircraft systems, aerodynamics, propulsion, aviation structures and aerospace engineering technologies.",
    },
    {
        title: "Biotechnology",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Combines engineering principles with biological sciences, biotechnology applications, laboratory techniques and industrial processes.",
    },
    {
        title: "Mechatronics Engineering",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Integrates mechanical engineering, electronics, automation, robotics, control systems and intelligent manufacturing technologies.",
    },
    {
        title: "Robotics & Artificial Intelligence",
        duration: "4 Years",
        type: "B.E.",
        description:
            "Focuses on robotics, automation, artificial intelligence, machine learning, sensors, control systems and intelligent machines.",
    },
];

const eligibility: string[] = [
    "Candidates must satisfy the eligibility requirements prescribed by the applicable admission authority and Government of Karnataka.",
    "Candidates seeking B.E. admission should have completed 10+2 / PUC or an equivalent qualification with the required subjects.",
    "For Karnataka admissions, eligible candidates can participate through the applicable KCET / KEA counselling process.",
    "Candidates may also seek admission through COMEDK UGET where applicable.",
    "Management quota admission may be available subject to the institute's current admission rules and applicable regulations.",
    "Minimum qualifying marks, subject combinations and entrance requirements can vary according to the admission category.",
];

const feeRows: FeeRow[] = [
    {
        category: "KEA / State Counselling",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
    {
        category: "Management Quota",
        course: "B.E. Programmes",
        tuition: "Confirm officially",
        college: "Confirm officially",
        university: "Confirm officially",
        total: "Confirm officially",
    },
];

const requiredDocuments = [
    "10th / SSLC Marks Card",
    "12th / PUC Marks Card",
    "KCET / COMEDK Rank Card",
    "KEA / COMEDK Allotment Letter",
    "Transfer Certificate",
    "Study Certificate",
    "Migration Certificate where applicable",
    "Income / Caste Certificate where applicable",
    "Aadhaar Card",
    "Passport-size photographs",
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

const reviews = [
    {
        name: "Verified Student Feedback",
        course: "Engineering Student",
        review:
            "Verified student feedback will be added here after confirmation.",
    },
    {
        name: "Verified Parent Feedback",
        course: "Parent Review",
        review:
            "Verified parent feedback will be added here after confirmation.",
    },
    {
        name: "Verified Student Feedback",
        course: "B.E. Aspirant",
        review:
            "Verified feedback about the admission process will be added here after confirmation.",
    },
];
return { collegeImage, collegeLogo, courses, eligibility, feeRows, requiredDocuments, tabs, reviews };
})()
} as const;

export type engineeringCollegeDetailSlug = keyof typeof engineeringCollegeDetails;
