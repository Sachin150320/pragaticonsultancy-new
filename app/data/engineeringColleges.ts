type College = {
  id: number;
  name: string;
  location: string;
  type: string;
  description: string;
  image: string;
  logo: string;
  href: string;
};

// Local images: /public/images/Engg-collegs/{id}.webp
// Local logos:  /public/images/Engg-collegs/logo/{id}.webp
const campusImage = (id: number) => `/images/Engg-collegs/${id}.webp`;

const collegeLogo = (id: number) => `/images/Engg-collegs/logo/${id}.webp`;

const collegeList = [
  ["Acharya Institute of Technology", "Soladevanahalli, Bengaluru", "Private", "acharya-institute-of-technology"],
  ["Akash Institute of Engineering and Technology", "Devanahalli, Bengaluru Rural", "Private", "akash-institute-of-engineering-and-technology"],
  ["AMC Engineering College", "Bannerghatta Road, Bengaluru", "Private", "amc-engineering-college"],
  ["Atria Institute of Technology", "Hebbal, Bengaluru", "Private", "atria-institute-of-technology"],
  ["Bangalore Institute of Technology", "V. V. Puram, Bengaluru", "Private", "bangalore-institute-of-technology"],
  ["Bangalore Technological Institute", "Chikkanayakanahalli Dinne, Bengaluru", "Private", "bangalore-technological-institute"],
  ["BMS College of Engineering", "Basavanagudi, Bengaluru", "Private", "bms-college-of-engineering"],
  ["BMS Institute of Technology & Management", "Yelahanka, Bengaluru", "Private", "bms-institute-of-technology-management"],
  ["Brindavan College of Engineering", "Yelahanka, Bengaluru", "Private", "brindavan-college-of-engineering"],
  ["C.M.R. Institute of Technology", "Brookefield, Bengaluru", "Private", "cmr-institute-of-technology"],
  ["Cambridge Institute of Technology", "K.R. Puram, Bengaluru", "Private", "cambridge-institute-of-technology"],
  ["Dayananda Sagar Academy of Technology & Management", "Kanakapura Road, Bengaluru", "Private", "dayananda-sagar-academy-of-technology-management"],
  ["Dayananda Sagar College of Engineering", "Kumaraswamy Layout, Bengaluru", "Private", "dayananda-sagar-college-of-engineering"],
  ["East Point College of Engineering and Technology", "Avalahalli, Bengaluru", "Private", "east-point-college-of-engineering-and-technology"],
  ["East West Institute of Technology", "BEL Layout, Bengaluru", "Private", "east-west-institute-of-technology"],
  ["JSS Academy of Technical Education", "Kengeri Main Road, Bengaluru", "Private", "jss-academy-of-technical-education"],
  ["M.S. Engineering College", "Sadahalli, Bengaluru", "Private", "ms-engineering-college"],
  ["M.S. Ramaiah Institute of Technology", "MSR Nagar, Bengaluru", "Private", "ms-ramaiah-institute-of-technology"],
  ["R.V. College of Engineering", "Mysore Road, Bengaluru", "Private", "rv-college-of-engineering"],
  ["R.R. Institute of Technology", "Chikkabanavara, Bengaluru", "Private", "rr-institute-of-technology"],
  ["Raja Rajeswari College of Engineering", "Kumbalgodu, Bengaluru", "Private", "raja-rajeswari-college-of-engineering"],
  ["SJB Institute of Technology", "Kengeri, Bengaluru", "Private", "sjb-institute-of-technology"],
  ["S.E.A. College of Engineering & Technology", "K.R. Puram, Bengaluru", "Private", "sea-college-of-engineering-technology"],
  ["Sambhram Institute of Technology", "Jalahalli East, Bengaluru", "Private", "sambhram-institute-of-technology"],
  ["Sapthagiri NPS University", "Hesaraghatta Main Road, Bengaluru", "University", "sapthagiri-nps-university"],
  ["Sir M. Visvesvaraya Institute of Technology", "Yelahanka, Bengaluru", "Private", "sir-m-visvesvaraya-institute-of-technology"],
  ["Sri Krishna Institute of Technology", "Chikkabanavara, Bengaluru", "Private", "sri-krishna-institute-of-technology"],
  ["Sri Venkateshwara College of Engineering", "KIAL Road, Bengaluru", "Private", "sri-venkateshwara-college-of-engineering"],
  ["T. John Institute of Technology", "Bannerghatta Road, Bengaluru", "Private", "t-john-institute-of-technology"],
  ["REVA University", "Yelahanka, Bengaluru", "University", "reva-university"],
  ["Alliance College of Engineering & Design, Alliance University", "Anekal, Bengaluru", "University", "alliance-college-of-engineering-design"],
  ["Presidency University", "Yelahanka, Bengaluru", "University", "presidency-university"],
  ["CMR University", "Bagalur Chagalatti, Bengaluru", "University", "cmr-university"],
  ["M.S. Ramaiah University of Applied Sciences", "MSR Nagar, Bengaluru", "University", "ms-ramaiah-university-of-applied-sciences"],
  ["R.V. Institute of Technology and Management", "J.P. Nagar, Bengaluru", "Private", "rv-institute-of-technology-and-management"],
  ["BGS College of Engineering and Technology", "Mahalaxmipuram, Bengaluru", "Private", "bgs-college-of-engineering-and-technology"],
  ["Aditya College of Engineering and Technology", "Yelahanka, Bengaluru", "Private", "aditya-college-of-engineering-and-technology"],
  ["CMN Institute of Technology", "Off Magadi Road, Herohalli, Bengaluru", "Private", "cmn-institute-of-technology"],
  ["Ramaiah University College of Engineering", "Jigani, Bengaluru", "University", "ramaiah-university-college-of-engineering"],
  ["RNS Institute of Technology (RNSIT)", "Bengaluru", "Private", "rns-institute-of-technology"],
  ["R.V. University", "Bengaluru", "University", "rv-university"],
  ["BMS University", "Bengaluru", "University", "bms-university"],
  // BCA colleges
  ["Christ University", "Bengaluru", "University", "christ-university"],
  ["Jain University", "Bengaluru", "University", "jain-university"],
  ["GIBS Business School", "Bengaluru", "Private", "gibs-business-school"],
  ["AIMS Institutes", "Bengaluru", "Private", "aims-institutes"],
  ["Kristu Jayanti University", "Bengaluru", "University", "kristu-jayanti-university"],
  ["AIMS IBS Business School", "Bengaluru", "Private", "aims-ibs-business-school"],
  ["St. Joseph's College of Commerce (SJCC)", "Bengaluru", "Private", "st-josephs-college-of-commerce-sjcc"],
  ["PES University (PESU)", "Bengaluru", "University", "pes-university-pesu"],
  ["Jyoti Nivas College Autonomous", "Bengaluru", "Private", "jyoti-nivas-college-autonomous"],
  ["Ramaiah College of Arts, Science and Commerce (RCASC)", "Bengaluru", "Private", "ms-ramaiah-college-of-arts-science-and-commerce-rcasc"],
  ["Acharya Bangalore B-School (ABBS)", "Bengaluru", "Private", "acharya-bangalore-b-school-abbs"],
  ["Acharya Institute of Graduate Studies (AIGS)", "Bengaluru", "Private", "acharya-institute-of-graduate-studies"],
  ["Dayananda Sagar Business Academy (DSBA)", "Bengaluru", "Private", "dayananda-sagar-business-academy-dsba"],
  ["Mount Carmel College Autonomous", "Bengaluru", "Private", "mount-carmel-college"],
  ["IFIM Institutions", "Bengaluru", "Private", "ifim-institutions"],
  ["RR Group of Institutions", "Bengaluru", "Private", "rr-group-of-institutions"],
  ["Dayananda Sagar College of Arts, Science and Commerce (DSCASC)", "Bengaluru", "Private", "dayananda-sagar-college-of-arts-science-and-commerce-dscasc"],
  ["BMS College of Commerce & Management (BMSCCM)", "Bengaluru", "Private", "bms-college-of-commerce-and-management-bmsccm"],
  ["Ramaiah Institute of Science and Management (RISM)", "Bengaluru", "Private", "ramaiah-institute-of-science-and-management-rism"],
  ["Aditya Institute of Management Studies and Research (AIMSR)", "Bengaluru", "Private", "aditya-institute-of-management-studies-and-research-aimsr"],
] as const;

export const engineeringColleges: College[] = collegeList.map(
  ([name, location, type, slug], index) => ({
    id: index + 1,
    name,
    location,
    type,
    description: `Explore courses, campus facilities and admission opportunities at ${name}. Contact Pragati Consultancy for guidance on college selection and admissions.`,
    image: campusImage(index + 1),
    logo: collegeLogo(index + 1),
    href: `/${slug}`,
  })
);