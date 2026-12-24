// Shared types and placeholder assets for college listings and detail pages.
export type CollegeListItem = {
  id: number;
  name: string;
  slug: string;
  location: string;
  type: string;
  course: string;
  description: string;
  image: string;
  logo: string;
  href?: string;
  address?: string;
  phone?: string[];
  courseCodes?: string[];
  courseSource?: string;
};

// Campus image used when a college has no photo yet.
export const DEFAULT_CAMPUS_IMAGE =
  "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&h=800&fit=crop";

// Blue square logo used when a college has no logo yet.
export const PLACEHOLDER_LOGO =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='12' fill='%232E3281'/><circle cx='32' cy='28' r='10' fill='white'/><rect x='18' y='42' width='28' height='6' rx='3' fill='white'/></svg>";
// Builds the path to a college's photo, for example:
// /images/paramedical-colleges/joshi-institute-of-para-medical-sciences-01.webp
export const campusPhoto = (slug: string, n: number = 1) =>
  `/images/paramedical-colleges/${slug}-0${n}.webp`;