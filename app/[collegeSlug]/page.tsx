import GenericCollegeDetailsRenderer from "@/app/components/colleges/GenericCollegeDetailsRenderer";
import { paramedicalColleges } from "@/app/data/paramedicalColleges";
import { managementColleges as managementList } from "@/app/data/managementColleges";
import type { CollegeListItem } from "@/app/data/collegeShared";

import { engineeringCollegeDetails } from "@/app/data/colleges/engineeringCollegeDetails";
import { medicalCollegeDetails } from "@/app/data/colleges/medicalCollegeDetails";
import { managementCollegeDetails } from "@/app/data/colleges/managementCollegeDetails";
import { nursingCollegeDetails } from "@/app/data/colleges/nursingCollegeDetails";

import EngineeringCollegeDetailsRenderer from "@/app/components/colleges/EngineeringCollegeDetailsRenderer";
import MedicalCollegeDetailsRenderer from "@/app/components/colleges/MedicalCollegeDetailsRenderer";
import ManagementCollegeDetailsRenderer from "@/app/components/colleges/ManagementCollegeDetailsRenderer";
import NursingCollegeDetailsRenderer from "@/app/components/colleges/NursingCollegeDetailsRenderer";

type CollegeRecord = Record<string, any>;

const engineering = engineeringCollegeDetails as CollegeRecord;
const medical = medicalCollegeDetails as CollegeRecord;
const management = managementCollegeDetails as CollegeRecord;
const nursing = nursingCollegeDetails as CollegeRecord;

// Generate all college URLs during production build
export function generateStaticParams() {
  const allSlugs = [
    ...Object.keys(engineering),
    ...Object.keys(medical),
    ...Object.keys(management),
    ...Object.keys(nursing),

    ...paramedicalColleges.map((college) => college.slug),

    ...(managementList as CollegeListItem[]).map((college) => college.slug),
  ];

  return [...new Set(allSlugs)].map((collegeSlug) => ({
    collegeSlug,
  }));
}

// Disable routes that are not generated during build
export const dynamicParams = false;

export default function CollegeByNamePage({
  params,
}: {
  params: { collegeSlug: string };
}) {
  const slug = params.collegeSlug;

  // Engineering colleges
  if (engineering[slug]) {
    return (
      <EngineeringCollegeDetailsRenderer
        slug={slug}
        data={engineering[slug]}
      />
    );
  }

  // Medical and Dental colleges
  if (medical[slug]) {
    return (
      <MedicalCollegeDetailsRenderer
        slug={slug}
        data={medical[slug]}
      />
    );
  }

  // Nursing and Pharmacy colleges
  if (nursing[slug]) {
    return (
      <NursingCollegeDetailsRenderer
        slug={slug}
        data={nursing[slug]}
      />
    );
  }

  // Management colleges with custom detail pages
  if (management[slug]) {
    return (
      <ManagementCollegeDetailsRenderer
        slug={slug}
        data={management[slug]}
      />
    );
  }

  // Paramedical colleges
  const paramedicalListItem = (
    paramedicalColleges as CollegeListItem[]
  ).find((college) => college.slug === slug);

  if (paramedicalListItem) {
    return (
      <GenericCollegeDetailsRenderer
        college={paramedicalListItem}
        categoryLabel="Paramedical"
        listingHref="/paramedicalcolleges"
      />
    );
  }

  // Management colleges using generic details layout
  const genericManagement = (
    managementList as CollegeListItem[]
  ).find((college) => college.slug === slug);

  if (genericManagement) {
    return (
      <GenericCollegeDetailsRenderer
        college={genericManagement}
        categoryLabel="Management"
        listingHref="/managementcolleges"
      />
    );
  }

  return <CollegeNotFound />;
}

function CollegeNotFound() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-white px-5">
      <div className="max-w-lg text-center">
        <h1 className="text-3xl font-bold text-[#2E3281]">
          College Not Found
        </h1>

        <p className="mt-3 text-slate-600">
          The college page you are looking for could not be found.
        </p>

        <a
          href="/"
          className="mt-6 inline-flex rounded-lg bg-[#2E3281] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a71320]"
        >
          Back to Home
        </a>
      </div>
    </main>
  );
}
