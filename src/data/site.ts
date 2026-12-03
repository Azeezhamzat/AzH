export const researchQuestions = [
  {
    title: 'How do groups preserve difference while deciding together?',
    summary: 'My doctoral research examines information diversity, independent judgement, influence, and collective accuracy in group decision-making, including when AI becomes part of the process.',
    status: 'Doctoral research',
    tags: ['Collective intelligence', 'Group decision-making'],
    href: '/research/#doctoral-research',
  },
  {
    title: 'What do farmers know that institutions do not?',
    summary: 'My master’s research used community knowledge methods to surface perceptions and experience that formal assessments often miss.',
    status: 'Completed study',
    tags: ['Agriculture', 'Community knowledge'],
    href: '/research/#community-knowledge',
  },
  {
    title: 'Whose knowledge survives when farming goes digital?',
    summary: 'Digital advisory systems can extend access while quietly replacing local observation with uniform recommendations.',
    status: 'Ongoing inquiry',
    tags: ['Knowledge systems', 'Digital systems'],
    href: '/research/#digital-agriculture',
  },
  {
    title: 'Who gets to imagine a country’s future?',
    summary: 'Anticipatory governance raises a collective-intelligence question: whose knowledge shapes the futures institutions prepare for?',
    status: 'Forthcoming chapter',
    tags: ['Governance', 'African futures'],
    href: '/research/#anticipatory-governance',
  },
];

export const publications = [
  {
    year: 'Forthcoming',
    type: 'Book chapter',
    title: 'Towards Anticipatory Innovation Systems: Learning from Africa’s Triangular Trap',
    authors: 'Karuri-Sebina, G., Adesida, O., and Hamzat, A. A.',
    venue: 'The New Handbook for National Innovation Systems and Developing Countries',
    description: 'A chapter on anticipatory governance in African innovation systems and the distributed knowledge that institutions include, or leave out, when planning for the future.',
    href: null,
    action: null,
    status: 'Accepted · Publication details to follow',
    shortStatus: 'Accepted',
    independent: false,
  },
  {
    year: '2022',
    type: 'Master’s thesis',
    title: 'Community Knowledge-Based Assessment of Smallholder Farmers’ Perception of Cluster Farming and Its Potential Role in Sustainable Accessibility to Farmer-Centric Support in Nigeria',
    authors: 'Hamzat, A. A.',
    venue: 'MSc thesis, Mohammed VI Polytechnic University · Open access on Zenodo (2023)',
    description: 'A community-centred assessment of how smallholder farmers in Nigeria understand cluster farming, and where local perception diverges from institutional assumptions.',
    href: 'https://doi.org/10.5281/zenodo.7678799',
    action: 'Read the thesis',
    status: null,
    shortStatus: null,
    independent: false,
  },
  {
    year: '2026',
    type: 'Manuscript under review',
    title: 'Five Decades of Greenhouse Gas Emissions in Africa (1970–2024): Structural Trends, Sub-Regional Divergence, and the Case for Climate Equity',
    authors: 'Hamzat, A. A.',
    venue: 'Independent research project',
    description: 'A self-directed research manuscript submitted for publication. Its analysis and findings are not being shared publicly while the editorial process is ongoing.',
    href: null,
    action: null,
    status: 'Submitted manuscript',
    shortStatus: 'Submitted',
    independent: true,
  },
];

export const education = [
  {
    period: '2025 to present',
    degree: 'PhD, AI-facilitated Collective Intelligence',
    institution: 'TCD-TUD SOHAM Centre · Dublin',
    note: 'Doctoral fellowship examining information diversity, influence, and collective accuracy in group decision-making, including when AI becomes part of the process.',
  },
  {
    period: '2020 to 2022',
    degree: 'MSc, Collective Intelligence',
    institution: 'Mohammed VI Polytechnic University · Morocco',
    note: 'Ibn Rochd Excellence Scholarship. Thesis on community knowledge in Nigerian farming communities, supervised by Mark Klein.',
  },
  {
    period: '2009 to 2014',
    degree: 'BTech, Crop and Environmental Protection',
    institution: 'Ladoke Akintola University of Technology · Nigeria',
    note: 'Foundation in agricultural science, environmental systems, and field research.',
  },
];

// Accounts for optional outside services. Leave a value empty and that feature stays off.
export const services = {
  // Buttondown username: shows the "new essays by email" form on essays and the Writing page.
  buttondownUsername: 'azeez',
  // GoatCounter site code (the part before .goatcounter.com): turns on private, cookie-free visitor counts.
  goatcounterCode: 'azeezhamzat',
};

// Kept in two parts so the full address never appears in the page source, where spam bots look.
// The footer script joins them in the visitor's browser (any element with data-email-user).
export const contactEmail = { user: 'azeezhamzat3', domain: 'gmail.com' };
