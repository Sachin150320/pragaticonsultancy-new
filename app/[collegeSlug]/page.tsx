"use client";

import { useParams } from "next/navigation";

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

export default function CollegeByNamePage() {
  const params = useParams<{ collegeSlug: string }>();
  const slug = params?.collegeSlug;

  if (!slug) {
    return <CollegeNotFound />;
  }

  // A single root URL is used for each college, for example /acharya-institute-of-technology.
  // If the same institution appears in more than one category, the first matching
  // category below is its canonical detail page.
  if (engineering[slug]) {
    return <EngineeringCollegeDetailsRenderer slug={slug} data={engineering[slug]} />;
  }

  if (medical[slug]) {
    return <MedicalCollegeDetailsRenderer slug={slug} data={medical[slug]} />;
  }

  if (nursing[slug]) {
    return <NursingCollegeDetailsRenderer slug={slug} data={nursing[slug]} />;
  }

  if (management[slug]) {
    return <ManagementCollegeDetailsRenderer slug={slug} data={management[slug]} />;
  }

  // Paramedical colleges and management colleges without a custom page
  // use the shared details layout.
  const paramedicalListItem = (paramedicalColleges as CollegeListItem[]).find(
    (c) => c.slug === slug
  );
  if (paramedicalListItem) {
    return (
      <GenericCollegeDetailsRenderer
        college={paramedicalListItem}
        categoryLabel="Paramedical"
        listingHref="/paramedicalcolleges"
      />
    );
  }

  const genericManagement = (managementList as CollegeListItem[]).find((c) => c.slug === slug);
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
        <h1 className="text-3xl font-bold text-[#2E3281]">College Not Found</h1>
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