export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  institution: string;
  shortInstitution: string;
  period: string;
  location: string;
  summary: string;
  details: {
    label: string;
    value: string;
  }[];
}

export interface ResearchPillar {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export interface UgcNetAttempt {
  session: string;
  qualification: string;
  marks: string;
  percentile: number;
}

export interface IcarAttempt {
  year: string;
  subject: string;
  score: string;
  rankNote: string;
}

export interface FieldworkEntry {
  id: string;
  program: string;
  site: string;
  duration: string;
  summary: string;
  outcomes: string[];
}

export interface CompetencyGroup {
  title: string;
  items: {
    name: string;
    context: string;
  }[];
}

export const profile = {
  name: 'Megha Mondal',
  role: 'Ph.D. Research Scholar in Agronomy',
  affiliation: 'Bidhan Chandra Krishi Viswavidyalaya, West Bengal',
  location: 'West Bengal, India',
  heroLead:
    'Investigating seed priming and sustainable nutrient management to strengthen growth, yield, and nutrient uptake in summer pulses.',
  aboutBio:
    'Megha Mondal is a Ph.D. Research Scholar in the Department of Agronomy at Bidhan Chandra Krishi Viswavidyalaya (BCKV), West Bengal. Holding an M.Sc. in Agronomy from Ramakrishna Mission Vivekananda Educational and Research Institute (RKMVERI) and a B.Sc. (Hons.) in Agriculture from The Neotia University, she pairs controlled field experimentation with grassroots agricultural extension experience.',
  emails: [
    {
      label: 'Institutional email',
      address: 'mondal.megha26@bckv.edu.in',
      primary: true,
    },
    {
      label: 'Personal academic email',
      address: 'meghamondal4445@gmail.com',
      primary: false,
    },
  ],
  orcid: {
    id: '0009-0004-5923-0983',
    url: 'https://orcid.org/0009-0004-5923-0983',
  },
  creativeNote: 'Outside the field and laboratory: drawing, vocal music, and listening to stories.',

  researchPillars: [
    {
      id: 'pulse-physiology',
      title: 'Pulse crop physiology',
      summary: 'Field diagnostics for summer green gram under regional agro-climatic stress.',
      detail:
        'Examining canopy development, dry matter partitioning, and reproductive efficiency in summer-grown Vigna radiata across varying field moisture regimes.',
    },
    {
      id: 'seed-priming',
      title: 'Seed priming techniques',
      summary: 'Pre-sowing conditioning for uniform emergence and early vigor.',
      detail:
        'Evaluating physiological seed invigoration methods that accelerate germination, improve stand establishment, and buffer seedlings against early-season variability.',
    },
    {
      id: 'nutrient-management',
      title: 'Nutrient management',
      summary: 'Balanced crop nutrition to raise yield and nutrient uptake efficiency.',
      detail:
        'Designing integrated nutrient schedules that align fertilizer responsiveness with pulse root-nodule activity and soil nutrient stewardship.',
    },
  ] satisfies ResearchPillar[],

  manuscript: {
    title:
      'Effect of Seed Priming and Nutrient Management on Growth, Yield and Nutrient Uptake of Summer Greengram [Vigna radiata (L.) Wilczek]',
    journal: 'Agricultural Research Journal (IndianJournals.com)',
    status: 'Submitted manuscript',
    submittedDate: 'November 4, 2026',
    manuscriptId: '106617',
    thesisNote:
      'Builds directly upon M.Sc. Agronomy research conducted at RKMVERI, Narendrapur Campus, under the supervision of Dr. Krishnendu Mondal.',
    supervisor: 'Dr. Krishnendu Mondal',
    institution: 'RKMVERI, Narendrapur Campus',
  },

  education: [
    {
      id: 'phd-bckv',
      degree: 'Doctor of Philosophy (Ph.D.) in Agronomy',
      field: 'Department of Agronomy',
      institution: 'Bidhan Chandra Krishi Viswavidyalaya (BCKV)',
      shortInstitution: 'BCKV, Mohanpur',
      period: '2025 to present',
      location: 'Mohanpur, Nadia, West Bengal',
      summary: 'Doctoral research in agronomy focused on sustainable pulse production systems.',
      details: [
        { label: 'Status', value: 'Ongoing doctoral scholar (admitted December 2025)' },
        { label: 'Department', value: 'Department of Agronomy, Faculty of Agriculture' },
        { label: 'Research direction', value: 'Pulse crop physiology, seed priming, and nutrient uptake' },
      ],
    },
    {
      id: 'msc-rkmveri',
      degree: 'Master of Science (M.Sc.) in Agronomy',
      field: 'Agronomy',
      institution: 'Ramakrishna Mission Vivekananda Educational and Research Institute (RKMVERI)',
      shortInstitution: 'RKMVERI, Narendrapur',
      period: 'Completed 2025',
      location: 'Narendrapur Campus, West Bengal',
      summary: 'Experimental thesis on seed priming and nutrient management in summer green gram.',
      details: [
        {
          label: 'Thesis title',
          value:
            'Effect of Seed Priming and Nutrient Management on Growth, Yield and Nutrient uptake of Summer Green gram [Vigna radiata (L.) Wilczek]',
        },
        { label: 'Supervisor', value: 'Dr. Krishnendu Mondal' },
        { label: 'Outcome', value: 'Manuscript submitted to Agricultural Research Journal (ID 106617)' },
      ],
    },
    {
      id: 'bsc-tnu',
      degree: 'Bachelor of Science (Honours) in Agriculture',
      field: 'Agricultural Sciences',
      institution: 'The Neotia University',
      shortInstitution: 'The Neotia University',
      period: '2019 to 2023',
      location: 'West Bengal',
      summary: 'Four-year honours training in agronomy, crop science, and rural agricultural extension.',
      details: [
        { label: 'Academic standing', value: '9.02 CGPA (recorded through Semester VI)' },
        {
          label: 'Practical modules',
          value: 'Rural Agricultural Work Experience (RAWE), KVK extension, and nursery management',
        },
      ],
    },
  ] satisfies EducationEntry[],

  qualifications: {
    ugcNetSummary: {
      headline: 'Four-time UGC-NET qualifier in Environmental Sciences',
      subject: 'Environmental Sciences (Code 089)',
      peakPercentile: '95.32 percentile',
      eligibility: 'Qualified for Assistant Professor and Ph.D. admission',
      attempts: [
        {
          session: 'June 2026',
          qualification: 'Assistant Professor and Ph.D. admission',
          marks: '144 / 300',
          percentile: 92.77,
        },
        {
          session: 'December 2025',
          qualification: 'Assistant Professor and Ph.D. admission',
          marks: '156 / 300',
          percentile: 95.32,
        },
        {
          session: 'December 2024',
          qualification: 'Assistant Professor and Ph.D. admission',
          marks: '158 / 300',
          percentile: 92.45,
        },
        {
          session: 'June 2024',
          qualification: 'Admission to Ph.D. only',
          marks: '128 / 300',
          percentile: 78.83,
        },
      ] satisfies UgcNetAttempt[],
    },
    icarSummary: {
      headline: 'National rank holder in ICAR AICE-JRF/SRF (Ph.D.) Agronomy',
      subject: 'Agronomy',
      attempts: [
        {
          year: '2026',
          subject: 'Agronomy',
          score: '190 / 480 marks',
          rankNote: 'Improved score across consecutive national cycles',
        },
        {
          year: '2025',
          subject: 'Agronomy',
          score: '111.93 / 480 marks',
          rankNote: 'Overall subject rank 402 out of 1,041 candidates (SC category rank 51)',
        },
      ] satisfies IcarAttempt[],
    },
  },

  fieldwork: [
    {
      id: 'rawe',
      program: 'Rural Agricultural Work Experience (RAWE)',
      site: 'Lakshmanpur village',
      duration: '5 weeks',
      summary: 'On-farm collaboration with local growers to connect agronomic science with village practice.',
      outcomes: [
        'Observed seasonal crop management constraints directly alongside smallholder farmers.',
        'Shared practical recommendations on field sanitation, seed care, and input scheduling.',
      ],
    },
    {
      id: 'kvk',
      program: 'Krishi Vigyan Kendra Field Internship',
      site: 'Rathindra Krishi Vigyan Kendra',
      duration: '8 weeks',
      summary: 'Hands-on training in bio-resource multiplication and farmer-facing extension workflows.',
      outcomes: [
        'Cultivated edible mushrooms under controlled substrate and moisture protocols.',
        'Managed Azolla multiplication units for sustainable nitrogen supplementation and practical extension demos.',
      ],
    },
    {
      id: 'nursery',
      program: 'Horticultural Nursery Internship',
      site: 'The Farmer Nursery',
      duration: '3 weeks',
      summary: 'Operational training in ornamental plant identification and commercial nursery upkeep.',
      outcomes: [
        'Catalogued flowering and ornamental species across propagation beds.',
        'Assisted with potting media preparation, irrigation routines, and stock care.',
      ],
    },
  ] satisfies FieldworkEntry[],

  competencies: [
    {
      title: 'Research and analytical tools',
      items: [
        {
          name: 'AgriAnalyze',
          context: 'Statistical design and agricultural experiment data analysis',
        },
        {
          name: 'Microsoft Office Suite',
          context: 'Experimental tabulation in Excel, thesis reporting in Word, and seminar decks in PowerPoint',
        },
      ],
    },
    {
      title: 'Communication and training',
      items: [
        {
          name: 'Languages',
          context: 'Bengali (fluent), English (fluent), and Hindi (conversational)',
        },
        {
          name: 'Professional certifications',
          context: 'Human Resource Development (Upskillz) and Spoken English (The British Institute)',
        },
      ],
    },
  ] satisfies CompetencyGroup[],
};
