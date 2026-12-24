
// Detail records for every college in paramedicalColleges.ts.
// Same shape as medicalCollegeDetails, built from one template
// so there is a single source of data.

import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  GraduationCap,
  Phone,
} from "lucide-react";

import {
  PARAMEDICAL_ADMISSION,
  paramedicalColleges,
  type ParamedicalCollege,
} from "../paramedicalColleges";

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

type Review = {
  name: string;
  course: string;
  review: string;
};

type Tab =
  | "admission"
  | "courses"
  | "eligibility"
  | "placements"
  | "contact"
  | "reviews";

const DURATION = "2 Years (PUC) / 3 Years (SSLC) + 3 months internship";

const CATALOG: Record<
  string,
  { title: string; description: string }
> = {
  DMLT: {
    title: "Diploma in Medical Laboratory Technology",
    description:
      "Covers collection and testing of blood, urine and other samples in clinical laboratories.",
  },
  DMIT: {
    title: "Diploma in Medical Imaging Technology",
    description:
      "Covers X-ray and other diagnostic imaging procedures, patient positioning and radiation safety.",
  },
  DHI: {
    title: "Diploma in Health Inspector",
    description:
      "Covers public health, sanitation, disease prevention and community health programmes.",
  },
  DMRT: {
    title: "Diploma in Medical Records Technology",
    description:
      "Covers organisation, coding and safe handling of patient records.",
  },
  DOTAT: {
    title: "Diploma in Operation Theatre and Anaesthesia Technology",
    description:
      "Covers theatre preparation, sterilisation, surgical equipment and anaesthesia support.",
  },
  DDT: {
    title: "Diploma in Dialysis Technology",
    description:
      "Covers operation of dialysis equipment and care of patients during dialysis.",
  },
  DOT: {
    title: "Diploma in Ophthalmic Technology",
    description:
      "Covers vision testing and assistance in eye examination and eye care procedures.",
  },
  DDM: {
    title: "Diploma in Dental Mechanics",
    description:
      "Covers fabrication of dentures, crowns and other dental appliances.",
  },
  DDH: {
    title: "Diploma in Dental Hygiene",
    description:
      "Covers preventive dental care, scaling and oral health education.",
  },
};

// Common eligibility information for paramedical colleges.
const eligibility: string[] = [
  PARAMEDICAL_ADMISSION.eligibility,
  PARAMEDICAL_ADMISSION.duration,
  PARAMEDICAL_ADMISSION.age,
  PARAMEDICAL_ADMISSION.process,
];

const requiredDocuments: string[] = [
  "SSLC Marks Card",
  "PUC Marks Card (if applicable)",
  "Transfer Certificate",
  "Study / Domicile Certificates where applicable",
  "Caste / Income Certificate where applicable",
  "Aadhaar Card",
  "Passport-size photographs",
];

const tabs: {
  id: Tab;
  label: string;
  icon: typeof GraduationCap;
}[] = [
  {
    id: "admission",
    label: "Admission",
    icon: GraduationCap,
  },
  {
    id: "courses",
    label: "Courses & Fees",
    icon: Building2,
  },
  {
    id: "eligibility",
    label: "Eligibility & Exams",
    icon: CheckCircle2,
  },
  {
    id: "placements",
    label: "Placements",
    icon: BriefcaseBusiness,
  },
  {
    id: "contact",
    label: "Contact",
    icon: Phone,
  },
];

function buildDetail(item: ParamedicalCollege) {
  const district = item.location.split(",")[0];

  const confirmed = item.courseCodes.length > 0;

  const codes = confirmed
    ? item.courseCodes
    : Object.keys(CATALOG);

  const words = item.name
    .replace(/\(.*?\)/g, "")
    .split(/[\s.&,'-]+/)
    .filter(Boolean);

  const abbr = words
    .filter((word) => !["of", "and"].includes(word.toLowerCase()))
    .map((word) => word[0].toUpperCase())
    .join("");

  const nameParts = item.name.split(" ");
  const split = Math.ceil(nameParts.length / 2);

  // Build course details safely.
  const courses: Course[] = codes
    .map((code) => {
      const course = CATALOG[code];

      if (!course) {
        return null;
      }

      return {
        title: course.title,
        duration: DURATION,
        type: "Diploma",
        description: course.description,
      };
    })
    .filter((course): course is Course => course !== null);

  // Do not publish estimated college fees as verified facts.
  // Fee details must be confirmed for the individual college and admission year.
  const feeRows: FeeRow[] = [];

  const courseSummary = confirmed
    ? `Listed courses: ${courses
        .map((course) => course.title)
        .join(", ")}.`
    : "The course list for this college is not yet confirmed. The diplomas shown are those approved by the Para Medical Board, not necessarily offered here.";

  const college = {
    name: item.name,
    abbr,

    titleLine1: nameParts.slice(0, split).join(" "),
    titleLine2: nameParts.slice(split).join(" "),

    city: district,
    area: item.address || district,
    locationLine: item.location,

    address: item.address,
    phone: item.phone,

    kindLabel: "Paramedical College",
    fieldLabel: "Paramedical Sciences",

    affiliation: "Karnataka Para Medical Board",

    quickFacts: [
      ["Level", "Diploma"],
      ["Affiliation", "Para Medical Board"],
      ["Location", district],
      [
        "Courses",
        confirmed ? `${courses.length} Listed` : "To be confirmed",
      ],
    ],

    about: [
      `${item.name} is a paramedical institute in ${district}, Karnataka.`,
      courseSummary,
      `Diploma admission is open after PUC Science, and after SSLC when PUC Science candidates are not enough. ${PARAMEDICAL_ADMISSION.duration}`,
      "Seat intake, hostel, facilities and placement records should be confirmed with the college before applying.",
    ],

    programmesLabel: "Paramedical Diploma Programmes",
    programmeCardText: courseSummary,

    campusCardText: `${item.name} is located in ${district}. Please confirm campus, hospital training and hostel facilities with the college.`,

    chooseStep:
      "Choose the paramedical diploma course according to your educational qualification and career interests.",

    counsellingStep:
      "Get guidance on Para Medical Board counselling and management seat admission.",

    coursesHeading: "Paramedical Courses and Fees",
    coursesIntro: courseSummary,

    // FIX: Removed undefined isGovt variable.
    // Do not assume government/private ownership without verified data.
    feeHeaders: ["Govt Quota", "Management Seat"],

    feeNote:
      "Fees vary by college, course, quota and admission year. Contact the college or our counselling team for the latest verified fee details.",

    examCards: [
      {
        title: "Merit Admission",
        text: "Admission is based on marks in the qualifying examination (PUC or SSLC).",
      },
      {
        title: "Board Counselling",
        text: PARAMEDICAL_ADMISSION.process,
      },
    ],

    careerIntro:
      "Paramedical diplomas prepare students for technical roles in hospitals, laboratories and diagnostic centres.",

    careerCards: [
      {
        title: "Hospital Training",
        text: "Courses include a three month internship.",
      },
      {
        title: "Career Options",
        text: "Diploma holders can work as technicians in hospitals, laboratories and diagnostic centres.",
      },
      {
        title: "Higher Studies",
        text: "Students may continue to related degree programmes, subject to university eligibility rules.",
      },
    ],

    careerSupport: [
      "Course selection guidance",
      "Career counselling",
      "Higher study options",
    ],

    services: [
      "Course & Career Guidance",
      "College Admission Counselling",
      "Eligibility & Admission Guidance",
      "Fee & Scholarship Guidance",
      "Document Verification Assistance",
      "Complete Admission Support",
    ],

    // Add only genuine reviews from real students or parents.
    reviews: [] as Review[],

    guidanceWord: "paramedical courses",

    ctaText: `Get guidance for course selection, eligibility and the ${item.name} admission process.`,
  };

  return {
    collegeImage: item.image,
    collegeLogo: item.logo,
    college,
    courses,
    feeRows,
    eligibility,
    requiredDocuments,
    tabs,
  };
}

// Generate detail records using the college slug as the key.
export const paramedicalCollegeDetails: Record<
  string,
  ReturnType<typeof buildDetail>
> = Object.fromEntries(
  paramedicalColleges.map((item) => [
    item.slug,
    buildDetail(item),
  ])
);

export type paramedicalCollegeDetailSlug =
  keyof typeof paramedicalCollegeDetails;
