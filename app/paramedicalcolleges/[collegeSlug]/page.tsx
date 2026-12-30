import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GenericCollegeDetailsRenderer from "@/app/components/colleges/GenericCollegeDetailsRenderer";
import { paramedicalColleges } from "@/app/data/paramedicalColleges";

type Props = { params: { collegeSlug: string } };

export const dynamicParams = true;

export function generateStaticParams() {
  return paramedicalColleges.map((college) => ({ collegeSlug: college.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const college = paramedicalColleges.find((item) => item.slug === params.collegeSlug);
  if (!college) return { title: "College Not Found" };
  return {
    title: `${college.name} | Paramedical College`,
    description: college.description,
  };
}



export default function ParamedicalCollegeDetailPage({ params }: Props) {
  const college = paramedicalColleges.find((item) => item.slug === params.collegeSlug);
  if (!college) notFound();

  return (
    <GenericCollegeDetailsRenderer
      college={college}
      categoryLabel="Paramedical"
      listingHref="/paramedicalcolleges"
    />
  );
}
