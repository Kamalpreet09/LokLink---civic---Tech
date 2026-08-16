// ---------------------------------------------------------------------------
// DEMO DATA — Government schemes directory
// ---------------------------------------------------------------------------
// Sample data for prototype purposes. Always verify current eligibility and
// application details on the official government portal before applying.
// ---------------------------------------------------------------------------

export const schemes = [
  {
    id: 'pmay',
    name: 'Pradhan Mantri Awas Yojana (Urban)',
    category: 'Housing',
    state: 'All India',
    ageGroup: 'Adults (18+)',
    eligibility: [
      'Household should not own a pucca house anywhere in India',
      'Annual household income within specified limits (EWS/LIG/MIG)',
      'Applicant or family member has not availed central housing assistance before',
    ],
    description:
      'A central government scheme aimed at providing affordable pucca housing to eligible urban households through subsidy on home loan interest.',
    benefits: [
      'Interest subsidy on home loans up to ₹2.67 lakh',
      'Financial assistance for construction or enhancement of houses',
      'Priority for women, SC/ST, and differently-abled applicants',
    ],
    documents: ['Aadhaar Card', 'Income Certificate', 'Bank Account Details', 'Property Documents (if any)'],
    department: 'Ministry of Housing and Urban Affairs',
  },
  {
    id: 'pmkisan',
    name: 'PM-KISAN Samman Nidhi',
    category: 'Agriculture',
    state: 'All India',
    ageGroup: 'Adults (18+)',
    eligibility: [
      'Small and marginal farmer families owning cultivable land',
      'Land records in the name of the applicant or family',
      'Excludes institutional landholders and high-income taxpayers',
    ],
    description:
      'Provides income support to landholding farmer families to help meet agricultural and household needs.',
    benefits: ['₹6,000 per year in three equal installments', 'Direct bank transfer (DBT)', 'No repayment required'],
    documents: ['Aadhaar Card', 'Land Ownership Papers', 'Bank Account Details'],
    department: 'Ministry of Agriculture and Farmers Welfare',
  },
  {
    id: 'ayushman',
    name: 'Ayushman Bharat — PM-JAY',
    category: 'Healthcare',
    state: 'All India',
    ageGroup: 'All ages',
    eligibility: [
      'Families identified as per SECC deprivation and occupational criteria',
      'Priority to economically vulnerable households',
      'No income tax paying members in the family (for most categories)',
    ],
    description:
      'A health insurance scheme offering free treatment coverage for secondary and tertiary hospitalisation at empanelled hospitals.',
    benefits: ['Cover up to ₹5 lakh per family per year', 'Cashless treatment at empanelled hospitals', 'Covers pre-existing conditions'],
    documents: ['Aadhaar Card', 'Ration Card', 'Ayushman Card (if already issued)'],
    department: 'National Health Authority',
  },
  {
    id: 'ujjwala',
    name: 'Pradhan Mantri Ujjwala Yojana',
    category: 'Welfare',
    state: 'All India',
    ageGroup: 'Adult women (18+)',
    eligibility: [
      'Woman applicant from a BPL household',
      'Household does not already have an LPG connection',
      'Valid identity and address proof',
    ],
    description: 'Provides LPG gas connections to women from below-poverty-line households to promote clean cooking fuel access.',
    benefits: ['Free LPG connection with first refill', 'Reduces dependence on traditional cooking fuel', 'Improves indoor air quality and health'],
    documents: ['Aadhaar Card', 'BPL Ration Card', 'Bank Account Details', 'Passport Size Photograph'],
    department: 'Ministry of Petroleum and Natural Gas',
  },
  {
    id: 'nsp-scholarship',
    name: 'National Scholarship Portal — Post-Matric Scholarship',
    category: 'Education',
    state: 'All India',
    ageGroup: 'Students (14–30)',
    eligibility: [
      'Student enrolled in a recognised post-matric course',
      'Family income within scheme-specified limits',
      'Belongs to eligible SC/ST/OBC/Minority/EWS category',
    ],
    description: 'A unified platform offering scholarships to students from disadvantaged sections to support higher education.',
    benefits: ['Tuition fee reimbursement', 'Maintenance allowance', 'Book grants for select courses'],
    documents: ['Aadhaar Card', 'Income Certificate', 'Caste Certificate', 'Institution Bonafide Certificate'],
    department: 'Ministry of Social Justice and Empowerment',
  },
  {
    id: 'pmuy-mudra',
    name: 'Pradhan Mantri MUDRA Yojana',
    category: 'Employment',
    state: 'All India',
    ageGroup: 'Adults (18+)',
    eligibility: [
      'Non-corporate, non-farm small and micro entrepreneurs',
      'Business plan or existing small business/shop/venture',
      'Not classified as a wilful loan defaulter',
    ],
    description: 'Offers collateral-free loans to micro and small enterprises to support entrepreneurship and self-employment.',
    benefits: ['Loans up to ₹10 lakh under Shishu, Kishor and Tarun categories', 'No collateral required', 'Available through banks and NBFCs'],
    documents: ['Aadhaar Card', 'Business Proof', 'Bank Statement', 'Passport Size Photograph'],
    department: 'Ministry of Finance',
  },
  {
    id: 'sukanya',
    name: 'Sukanya Samriddhi Yojana',
    category: 'Welfare',
    state: 'All India',
    ageGroup: 'Girl child (below 10)',
    eligibility: [
      'Girl child below 10 years of age at account opening',
      'Account opened by parent or legal guardian',
      'Maximum two accounts per family (with exceptions)',
    ],
    description: 'A small savings scheme for the girl child to encourage long-term savings towards her education and marriage expenses.',
    benefits: ['Attractive government-fixed interest rate', 'Tax benefits under Section 80C', 'Partial withdrawal allowed for education'],
    documents: ['Birth Certificate of Girl Child', 'Aadhaar Card of Guardian', 'Address Proof'],
    department: 'Ministry of Finance',
  },
  {
    id: 'pmegp',
    name: 'Prime Minister Employment Generation Programme',
    category: 'Employment',
    state: 'All India',
    ageGroup: 'Adults (18+)',
    eligibility: [
      'Age 18 years and above',
      'Minimum educational qualification for projects above ₹10 lakh',
      'No income ceiling for setting up new enterprise',
    ],
    description: 'A credit-linked subsidy scheme to generate self-employment opportunities through new micro-enterprises.',
    benefits: ['Subsidy of 15–35% of project cost', 'Bank loan for the remaining project cost', 'Higher subsidy for women, SC/ST and special categories'],
    documents: ['Aadhaar Card', 'Project Report', 'Educational Certificates', 'Caste Certificate (if applicable)'],
    department: 'Ministry of Micro, Small and Medium Enterprises',
  },
]

export const schemeCategories = [...new Set(schemes.map((s) => s.category))]
export const schemeStates = [...new Set(schemes.map((s) => s.state))]
export const schemeAgeGroups = [...new Set(schemes.map((s) => s.ageGroup))]

export function getSchemeById(id) {
  return schemes.find((s) => s.id === id)
}
