type College = {
  name: string;
  slug: string;
  location: string;
  type: string;
  description: string;
  image: string;
  logo: string;
};

type CollegeInput = {
  name: string;
  location: string;
  type: string;
  domain?: string;
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/* ------------------------------------------------------------------ */
/*  LOCAL IMAGE PATHS                                                  */
/*  College photo : /images/medical-coolleges/{number}.webp            */
/*  College logo  : /images/medical-coolleges/logo/{file}.webp         */
/* ------------------------------------------------------------------ */
const IMAGE_PATH = "/images/medical-coolleges";
const LOGO_PATH = "/images/medical-coolleges/logo";

// Used only if a college photo fails to load.
export const FALLBACK_IMAGE = `${IMAGE_PATH}/DSC09073_JPG.webp`;


// Used when a college has no logo file, or a logo fails to load.
export const FALLBACK_LOGO =
  "https://www.google.com/s2/favicons?domain=rguhs.ac.in&sz=128";

// Logo file name for each college, in the SAME ORDER as collegeData below.
// null = no logo file available, so the fallback logo is used.
const collegeLogos: (string | null)[] = [
  // MEDICAL COLLEGES (1 - 65)
  "1", "2", "3", "4", null, "6", "7", "8", "9", "10", // 1-10  (5 = Mandya: no logo file)
  "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", // 11-20  (16 = Kempegowda)
  "21", "22", "23", "24", "25", "26", "27", "28_png", "29", "30", // 21-30
  "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", // 31-40
  "49", "50", "51", "52", "53", "54", "55", "56", "57", "58", // 41-50
  "59", "60", "61", "62", "63", "64", "65", "66", "67", "68", // 51-60
  "69", "70", "71", null, "73", // 61-65  (64 = Sri Chamundeshwari: no logo file)

  // DENTAL COLLEGES (66 - 102)
  "74", "75", "76", "77", "78", "79", "72", "19", "82", "83", // 66-75  (72 = Krishnadevaraya)
  "84", "85", "86", "87", "88", "89", "90", "91", "92", "93", // 76-85
  "94", null, "96", "97", "98", "99", "100", "34", "102", "103", // 86-95  (87 = Oxford Dental: no logo file)
  "104", "104", "105", "106", "107", "108", "109", // 96-102
];

const collegeData: CollegeInput[] = [
  // MEDICAL COLLEGES

  {
    name: "Bangalore Medical College and Research Institute",
    location: "Bengaluru, Karnataka",
    type: "Government",
    domain: "bmcri.karnataka.gov.in",
  },
  {
    name: "Mysore Medical College and Research Institute",
    location: "Mysuru, Karnataka",
    type: "Government",
    domain: "mmcri.karnataka.gov.in",
  },
  {
    name: "Karnataka Institute of Medical Sciences",
    location: "Hubballi, Karnataka",
    type: "Government",
    domain: "kimshubli.org",
  },
  {
    name: "Vijayanagar Institute of Medical Sciences",
    location: "Ballari, Karnataka",
    type: "Government",
    domain: "vims.ac.in",
  },
  {
    name: "Mandya Institute of Medical Sciences",
    location: "Mandya, Karnataka",
    type: "Government",
    domain: "mims.karnataka.gov.in",
  },
  {
    name: "Belgaum Institute of Medical Sciences",
    location: "Belagavi, Karnataka",
    type: "Government",
    domain: "bimsbelgaum.org",
  },
  {
    name: "Hassan Institute of Medical Sciences",
    location: "Hassan, Karnataka",
    type: "Government",
    domain: "hims-hassan.karnataka.gov.in",
  },
  {
    name: "Shimoga Institute of Medical Sciences",
    location: "Shivamogga, Karnataka",
    type: "Government",
    domain: "sims-shimoga.karnataka.gov.in",
  },
  {
    name: "Raichur Institute of Medical Sciences",
    location: "Raichur, Karnataka",
    type: "Government",
  },
  {
    name: "Bidar Institute of Medical Sciences",
    location: "Bidar, Karnataka",
    type: "Government",
  },
  {
    name: "Kidwai Cancer Institute",
    location: "Bengaluru, Karnataka",
    type: "Government",
    domain: "kidwai.karnataka.gov.in",
  },
  {
    name: "Indira Gandhi Institute of Child Health",
    location: "Bengaluru, Karnataka",
    type: "Government",
  },
  {
    name: "Employees State Insurance Corporation Medical College",
    location: "Kalaburagi, Karnataka",
    type: "Government",
  },
  {
    name: "Jaya Jagadguru Murugharajendra Medical College",
    location: "Davangere, Karnataka",
    type: "Private",
  },
  {
    name: "M.S. Ramaiah Medical College",
    location: "Bengaluru, Karnataka",
    type: "Private University",
    domain: "msrmc.ac.in",
  },
  {
    name: "Kempegowda Institute of Medical Sciences",
    location: "Bengaluru, Karnataka",
    type: "Private",
    domain: "kimsbangalore.edu.in",
  },
  {
    name: "Mahadevappa Rampure Medical College",
    location: "Kalaburagi, Karnataka",
    type: "Private",
    domain: "mrmedicalcollege.com",
  },
  {
    name: "Adichunchanagiri Institute of Medical Sciences",
    location: "Bellur, Mandya, Karnataka",
    type: "Private University",
    domain: "acsm.edu.in",
  },
  {
    name: "K. Venkataramana Gowda Medical College and Hospital",
    location: "Sullia, Karnataka",
    type: "Private",
    domain: "kvgmedicalcollege.org",
  },
  {
    name: "Dr. B.R. Ambedkar Medical College",
    location: "Bengaluru, Karnataka",
    type: "Private",
    domain: "bramc.org",
  },
  {
    name: "Shymanuru Shivashankarappa Institute of Medical Sciences",
    location: "Davangere, Karnataka",
    type: "Private",
  },
  {
    name: "S. Nijalingappa Medical College and Research Centre",
    location: "Bagalkot, Karnataka",
    type: "Private",
  },
  {
    name: "Sri Basaveshwara Medical College and Hospital",
    location: "Chitradurga, Karnataka",
    type: "Private",
  },
  {
    name: "Al-Ameen Medical College",
    location: "Vijayapura, Karnataka",
    type: "Private",
    domain: "alameenbgp.org",
  },
  {
    name: "Father Muller Institute of Medical Education and Research",
    location: "Mangaluru, Karnataka",
    type: "Private",
    domain: "fathermuller.edu.in",
  },
  {
    name: "Vydehi Institute of Medical Science and Research Centre",
    location: "Bengaluru, Karnataka",
    type: "Private",           
    domain: "vydehi.org",
  },
  {
    name: "Sri Dharmasthala Manjunatheshwara Medical College",
    location: "Dharwad, Karnataka",
    type: "Private University",
    domain: "sdmmedicalcollege.org",
  },
  {
    name: "M.V.J. Medical College and Research Hospital",
    location: "Channasandra, Bengaluru, Karnataka",
    type: "Private",
    domain: "mvjmc.edu.in",
  },
  {
    name: "Navodaya Medical College",
    location: "Raichur, Karnataka",
    type: "Private",
    domain: "navodayamedicalcollege.com",
  },
  {
    name: "A.J. Institute of Medical Sciences",
    location: "Mangaluru, Karnataka",
    type: "Private",
    domain: "ajims.edu.in",
  },
  {
    name: "Kasturba Medical College, Mangalore",
    location: "Mangaluru, Karnataka",
    type: "Deemed",
    domain: "manipal.edu",
  },
  {
    name: "Kasturba Medical College, Manipal",
    location: "Manipal, Karnataka",
    type: "Deemed",
    domain: "manipal.edu",
  },
  {
    name: "Sanjay Gandhi Institute of Trauma and Orthopaedics",
    location: "Bengaluru, Karnataka",
    type: "Government",
  },
  {
    name: "Jagadguru Sri Shivarathreeswara Medical College",
    location: "Mysuru, Karnataka",
    type: "Deemed",
    domain: "jssuni.edu.in",
  },
  {
    name: "K.S. Hegde Medical Academy",
    location: "Mangaluru, Karnataka",
    type: "Deemed",
    domain: "kshema.edu.in",
  },
  {
    name: "Yenepoya Medical College",
    location: "Mangaluru, Karnataka",
    type: "Deemed",
    domain: "yenepoya.edu.in",
  },
  {
    name: "ESI Medical College, Bangalore",
    location: "Bengaluru, Karnataka",
    type: "Government",
  },
  {
    name: "Khaja Bande Navaz Institute of Medical Sciences",
    location: "Kalaburagi, Karnataka",
    type: "Private University",
    domain: "kbn.university",
  },
  {
    name: "B M Patil Medical College",
    location: "Vijayapura, Karnataka",
    type: "Government",
    domain: "bldeuniversity.ac.in",
  },
  {
    name: "Sapthagiri Institute of Medical Sciences",
    location: "Bengaluru, Karnataka",
    type: "Private University",
    domain: "simsrc.edu.in",
  },
  {
    name: "B G S Global Institute of Medical Sciences",
    location: "Bengaluru, Karnataka",
    type: "Private",
    domain: "bgsgims.edu.in",
  },
  {
    name: "Srinivas Institute of Medical Science and Research Centre",
    location: "Mangaluru, Karnataka",
    type: "Private University",
    domain: "srinivasgroup.com",
  },
  {
    name: "St. Johns Medical College",
    location: "Bengaluru, Karnataka",
    type: "Private",
    domain: "stjohns.in",
  },
  {
    name: "Dharwad Institute of Mental Health and Neurosciences",
    location: "Dharwad, Karnataka",
    type: "Government",
  },
  {
    name: "Gadag Institute of Medical Science",
    location: "Gadag, Karnataka",
    type: "Government",
  },
  {
    name: "SDS Tuberculosis Research Centre and Rajiv Gandhi Institute of Chest Diseases",
    location: "Bengaluru, Karnataka",
    type: "Government",
  },
  {
    name: "Akash Institute of Medical Sciences and Research Centre",
    location: "Bengaluru, Karnataka",
    type: "Private",
    domain: "aims.ac.in",
  },
  {
    name: "The Oxford Medical College Hospital and Research Centre",
    location: "Bengaluru, Karnataka",
    type: "Private",
    domain: "theoxfordmedicalcollege.org",
  },
  {
    name: "Sri Devi Institute of Medical Sciences and Research Centre",
    location: "Tumakuru, Karnataka",
    type: "Private",
  },
  {
    name: "Gulbarga Institute of Medical Science",
    location: "Kalaburagi, Karnataka",
    type: "Government",
  },
  {
    name: "Koppal Institute of Medical Science",
    location: "Koppal, Karnataka",
    type: "Government",
  },
  {
    name: "Kanachur Institute of Medical Science",
    location: "Mangaluru, Karnataka",
    type: "Private",
    domain: "kanachur.edu.in",
  },
  {
    name: "Subbaiah Institute of Medical Science",
    location: "Shivamogga, Karnataka",
    type: "Private",
    domain: "subbaiahmedicalcollege.com",
  },
  {
    name: "Karwar Institute of Medical Sciences",
    location: "Karwar, Karnataka",
    type: "Government",
  },
  {
    name: "Kodagu Institute of Medical Sciences",
    location: "Kodagu, Karnataka",
    type: "Government",
  },
  {
    name: "Chamarajanagar Institute of Medical Science",
    location: "Chamarajanagar, Karnataka",
    type: "Government",
  },
  {
    name: "East Point College of Medical Sciences",
    location: "Bengaluru, Karnataka",
    type: "Private",
    domain: "eastpoint.ac.in",
  },
  {
    name: "Shri Atal Bihari Vajpayee Institute of Medical Science",
    location: "Location not specified",
    type: "Government",
    domain: "abvims.edu.in",
  },
  {
    name: "Dr. Chandramma Dayananda Sagar Institute of Medical Education and Research",
    location: "Harohalli, Karnataka",
    type: "Private University",
    domain: "dscmch.com",
  },
  {
    name: "Chikkamagaluru Institute of Medical Sciences",
    location: "Chikkamagaluru, Karnataka",
    type: "Government",
  },
  {
    name: "Chikkaballapura Institute of Medical Sciences",
    location: "Chikkaballapura, Karnataka",
    type: "Government",
  },
  {
    name: "Haveri Institute of Medical Sciences",
    location: "Haveri, Karnataka",
    type: "Government",
  },
  {
    name: "Siddaganga Medical College and Research Institute",
    location: "Tumakuru, Karnataka",
    type: "Private",
    domain: "smctumkur.ac.in",
  },
  {
    name: "Sri Chamundeshwari Medical College Hospital and Research Institute",
    location: "Channapatna, Ramanagara, Karnataka",
    type: "Private",
  },
  {
    name: "Sri Madhusudan Sai Institute of Medical Sciences and Research",
    location: "Muddenahalli, Chikkaballapura, Karnataka",
    type: "Private University",
    domain: "smsimsr.org",
  },

  // DENTAL COLLEGES

  {
    name: "Government Dental College",
    location: "Fort, Bengaluru, Karnataka",
    type: "Government",
  },
  {
    name: "Bapuji Dental College and Hospital",
    location: "Davangere, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "College of Dental Sciences",
    location: "Davangere, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "Academy of Medical Education Dental College",
    location: "Raichur, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "Dayananda Sagar College of Dental Sciences",
    location: "Kumaraswamy Layout, Bengaluru, Karnataka",
    type: "Private Unaided",
    domain: "dsce.edu.in",
  },
  {
    name: "HKE S Nijalingappa Dental College",
    location: "Kalaburagi, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "Krishnadevaraya College of Dental Sciences",
    location: "H M Halli, Yelahanka, Bengaluru, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "K. Venkataramana Gowda Dental College",
    location: "Sullia, Karnataka",
    type: "Private Unaided",
    domain: "kvgdentalcollege.org",
  },
  {
    name: "Dr. M.R. Ambedkar Dental College and Hospital",
    location: "Cooke Town, Bengaluru, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "M.S. Ramaiah University of Applied Sciences",
    location: "MSR Nagar, Bengaluru, Karnataka",
    type: "Private/Deemed University",
    domain: "msruas.ac.in",
  },
  {
    name: "D.A. Pandu Memorial RV Dental College",
    location: "J P Nagar, Bengaluru, Karnataka",
    type: "Private Unaided",
    domain: "rvdentalcollege.org",
  },
  {
    name: "PM Nadagowda Memorial Dental College and Hospital",
    location: "Bagalkot, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "Vokkaligara Sangha Dental College and Hospital",
    location: "V V Puram, Bengaluru, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "K L E S Institute of Dental Sciences",
    location: "Yeshwanthpur, Bengaluru, Karnataka",
    type: "Private Unaided",
    domain: "kledental-bgm.edu.in",
  },
  {
    name: "Sri Hasanamba Dental College and Hospital",
    location: "Hassan, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "Maratha Mandal Dental College",
    location: "Belagavi, Karnataka",
    type: "Private Unaided",
    domain: "mmcdentalcollege.org",
  },
  {
    name: "Al-Ameen Dental College",
    location: "Vijayapura, Karnataka",
    type: "Minority",
    domain: "alameenbgp.org",
  },
  {
    name: "Al Badar Dental College and Hospital",
    location: "Kalaburagi, Karnataka",
    type: "Minority",
  },
  {
    name: "Bangalore Institute of Dental Sciences and Hospital",
    location: "Hosur Main Road, Bengaluru, Karnataka",
    type: "Minority",
    domain: "bids.ac.in",
  },
  {
    name: "Vydehi Institute of Dental Sciences and Research Centre",
    location: "Whitefield Road, Bengaluru, Karnataka",
    type: "Minority",
    domain: "vydehi.org",
  },
  {
    name: "Coorg Institute of Dental Sciences",
    location: "Virajpet, Karnataka",
    type: "Minority",
    domain: "coorginstituteofdental.org",
  },
  {
    name: "Oxford Dental College",
    location: "Bommanahalli, Hosur Road, Bengaluru, Karnataka",
    type: "Minority",
    domain: "theoxforddentalcollege.org",
  },
  {
    name: "A.J. Institute of Dental Sciences",
    location: "Mangaluru, Karnataka",
    type: "Minority",
    domain: "ajims.edu.in",
  },
  {
    name: "K.G.F. College of Dental Sciences",
    location: "K.G.F., Karnataka",
    type: "Minority",
  },
  {
    name: "Sri Dharmasthala Manjunatheshwara Dental College",
    location: "Sattur, Dharwad, Karnataka",
    type: "Private/Deemed University",
    domain: "sdmmedicalcollege.org",
  },
  {
    name: "Navodaya Dental College",
    location: "Raichur, Karnataka",
    type: "Minority",
    domain: "navodayadentalcollege.org",
  },
  {
    name: "Sri Rajiv Gandhi Dental College",
    location: "Chola Nagar, Bengaluru, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "Jagadguru Suttur Shivarathreeshwara Dental College",
    location: "Mysuru, Karnataka",
    type: "Private/Deemed University",
    domain: "jssuni.edu.in",
  },
  {
    name: "Raja Rajeshwari Dental College and Hospital",
    location: "Kumbalagodu, Bengaluru, Karnataka",
    type: "Minority",
    domain: "rrdch.org",
  },
  {
    name: "Sharavathi Dental College",
    location: "Shivamogga, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "Manipal College of Dental Sciences, Mangalore",
    location: "Mangaluru, Karnataka",
    type: "Private/Deemed University",
    domain: "manipal.edu",
  },
  {
    name: "Manipal College of Dental Science, Manipal",
    location: "Manipal, Karnataka",
    type: "Private/Deemed University",
    domain: "manipal.edu",
  },
  {
    name: "Sri Jagadguru Murugharajendra Dental College",
    location: "Chitradurga, Karnataka",
    type: "Private/Deemed University",
  },
  {
    name: "Srinivasa Institute of Dental Science",
    location: "Mangaluru, Karnataka",
    type: "Minority",
    domain: "srinivasgroup.com",
  },
  {
    name: "S.B. Patil Institute of Dental Science",
    location: "Bidar, Karnataka",
    type: "Private Unaided",
  },
  {
    name: "Subbaiah Institute of Dental Science",
    location: "Shivamogga, Karnataka",
    type: "Minority",
    domain: "subbaiahmedicalcollege.com",
  },
  {
    name: "Employees State Insurance Corporation Dental College",
    location: "Kalaburagi, Karnataka",
    type: "Government",
  },
];

export const medicalColleges: College[] = collegeData.map((college, index) => {
  const slug = college.name === "Kodagu Institute of Medical Sciences"
    ? "kodagu-institute-of-medical-sciences-kodagu"
    : slugify(college.name);
  const collegeNumber = index + 1;
  const logoFile = collegeLogos[index];

  return {
    ...college,
    slug,
    description: `${college.name} is a medical or dental institution. Contact our admission counsellors for guidance about available courses, eligibility requirements and admission procedures.`,
    image: `${IMAGE_PATH}/${collegeNumber}.webp`,
    logo: logoFile ? `${LOGO_PATH}/${logoFile}.webp` : FALLBACK_LOGO,
  };
});

