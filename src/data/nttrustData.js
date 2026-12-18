export const ORG_INFO = {
  name: 'Nttrust',
  legalName: 'NTTRUST (Help Them Shine Trust)',
  tagline: 'Helping • Healing • Caring',
  since: 'Transforming Lives Since 2020',
  regNo: 'Regd. Trust • 12A & 80G Certified',
  location: 'Ghaziabad & Delhi NCR, Uttar Pradesh',
  phonePrimary: '+91 7669990505',
  phoneAlternate: '+91 7669990507',
  email: 'htstrust@gmail.com',
  whatsappNumber: '917669990505',
  vision:
    'An India where no one is deprived of basic needs, and all citizens are empowered socially, economically, and culturally.',
  mission:
    'Eradicate social inequalities through education, women empowerment, healthcare, nutrition, and environmental conservation initiatives across the nation.',
  aboutSummary:
    'Nttrust is a grassroots social welfare organization transforming lives since 2020. We work directly with underprivileged communities across Ghaziabad and Delhi NCR to provide free education, menstrual health & women empowerment, nutritious meals, environmental drives, and community relief.',
  bankDetails: {
    accountName: 'HELP THEM SHINE TRUST',
    accountNumber: '50200052424207',
    ifsc: 'HDFC0000153',
    bankName: 'HDFC Bank Ltd.',
    upiId: 'nttrust@hdfcbank',
  },
};

export const CREDENTIALS = [
  { label: 'Transforming Lives Since 2020', sub: 'Grassroots Action' },
  { label: '12A & 80G Certified', sub: 'Tax Exemption Valid' },
  { label: 'CSR-1 & NITI Aayog Compliant', sub: 'Verified NGO Partner' },
  { label: 'Ghaziabad & Delhi NCR', sub: 'Community Embedded' },
];

export const IMPACT_STATS = [
  { value: 5000, suffix: '+', label: 'Students Funded', sub: 'Academic & digital support' },
  { value: 100000, suffix: '+', label: 'Sanitary Pads Distributed', sub: 'Menstrual health mission' },
  { value: 1200, suffix: '+', label: 'Educators Certified', sub: 'Modern teaching methods' },
  { value: 200, suffix: '+', label: 'Smart Classrooms', sub: 'Digital literacy & AI' },
];

export const PROGRAMS = [
  {
    id: 'education',
    tag: 'Flagship Initiative',
    category: 'Education',
    title: 'Free Schooling & Digital Classrooms',
    description:
      'Free education and extracurricular activities for 150+ underprivileged children in slums, alongside 200 smart digital classrooms and night school programs with an 85% success rate.',
    highlights: [
      'Free education & books for 150+ children in slums',
      '5,000+ students supported with full academic funding',
      '1,200+ educators certified in modern methods',
      '85% success rate in evening & night school programs',
    ],
    location: 'Ghaziabad & NCR Learning Centers',
    image: '/images/hero-education.jpg',
    iconName: 'GraduationCap',
  },
  {
    id: 'women-empowerment',
    tag: 'Livelihood & Dignity',
    category: 'Healthcare & Women',
    title: 'Menstrual Health & Women Empowerment',
    description:
      'Distributing 1 lakh+ sanitary pads, conducting 100+ menstrual health camps annually, resolving 350+ domestic support cases, and building vocational & e-commerce pathways for women entrepreneurs.',
    highlights: [
      '1,00,000+ sanitary pads distributed across communities',
      '100+ menstrual health awareness camps annually',
      'Vocational tailoring & e-commerce platform for women',
      '350+ support & counseling cases resolved with dignity',
    ],
    location: 'Community Empowerment Hubs',
    image: '/images/women-empowerment.jpg',
    iconName: 'Scissors',
  },
  {
    id: 'healthcare',
    tag: 'Public Health',
    category: 'Healthcare',
    title: 'Community Health & Hygiene Camps',
    description:
      'Free medical checkup camps, essential OTC medicines, first-aid awareness, and preventive healthcare drives in partnership with local doctors and hospitals.',
    highlights: [
      'Regular free health screening & checkup camps',
      'First-aid kits & essential OTC medicine distribution',
      'Preventive hygiene & maternal wellness workshops',
      'Collaborative hospital & volunteer doctor outreach',
    ],
    location: 'Slum & Rural Outreach Zones',
    image: '/images/healthcare-camp.jpg',
    iconName: 'Stethoscope',
  },
  {
    id: 'food-security',
    tag: 'Nutrition & Care',
    category: 'Nutrition',
    title: 'Food Security & Nutrition Drive',
    description:
      'Weekly nutritious meals, dry ration kits, and baby nutrition support for underprivileged children and families in need across Ghaziabad.',
    highlights: [
      'Weekly hot nutritious meals for children & families',
      'Dry ration kits & packed nutrition distribution',
      'Dedicated baby food & maternal nutrition packs',
      'Zero-hunger weekend community kitchens',
    ],
    location: 'Ghaziabad & Vasundhara',
    image: '/images/food-drive.jpg',
    iconName: 'HeartHandshake',
  },
  {
    id: 'green-warriors',
    tag: 'Environment',
    category: 'Environment',
    title: 'Green Warriors & Climate Action',
    description:
      'Plantation drives, pollution awareness, 25 metric tons recycled monthly, 120 schools powered by solar energy, and 500+ rainwater harvesting systems installed.',
    highlights: [
      '25 metric tons of waste recycled every month',
      '120 schools supported with clean solar energy',
      '500+ rainwater harvesting systems installed',
      '1M+ students engaged through climate curriculum',
    ],
    location: 'Schools & Urban Parks, NCR',
    image: '/images/green-warriors.jpg',
    iconName: 'Leaf',
  },
  {
    id: 'community-welfare',
    tag: 'Direct Relief',
    category: 'Community & Rescue',
    title: 'Unusable Goods & Animal Welfare',
    description:
      'Collecting and redistributing usable clothing, seasonal wear, and school supplies to families in need, alongside rescue and rehabilitation care for stray animals.',
    highlights: [
      'Clothing, winter wear & school bag redistribution',
      'Direct doorstep collection & transparent delivery',
      'Stray & injured animal rescue and medical care',
      'Community-led kindness & zero-waste drives',
    ],
    location: 'Ghaziabad & Delhi NCR',
    image: '/images/about-community.jpg',
    iconName: 'Users',
  },
];

export const COLLEGE_PARTNERS = [
  'Amity University',
  'Sunder Deep College',
  'IME College',
  'ITS Engineering College',
  'LR College',
];

export const JOIN_TRACKS = [
  {
    id: 'volunteer',
    title: 'Volunteer',
    subtitle: 'Contribute your time and skills on the ground',
    benefits: [
      'Flexible time commitment around your schedule',
      'Skill development workshops & field exposure',
      'Networking with passionate changemakers',
      'Official participation certificates',
    ],
    cta: 'Register as Volunteer',
  },
  {
    id: 'member',
    title: 'Trust Member',
    subtitle: 'Take on leadership roles and drive projects',
    benefits: [
      'Leadership roles in active community drives',
      'Hands-on project management experience',
      'Professional references & mentorship',
      'Team building & annual review summits',
    ],
    cta: 'Register as Member',
  },
  {
    id: 'intern',
    title: 'College Intern',
    subtitle: 'Real-world social impact internship experience',
    benefits: [
      'Performance-based certificate & skill matrix',
      'Permanent volunteer role + Letter of Recommendation',
      'Nttrust welcome kit for registered participants',
      'Annual registration validity with renewal',
    ],
    cta: 'Apply as Intern',
  },
];

export const MATERIAL_DONATIONS = [
  {
    category: 'Education Supplies',
    items: ['Notebooks & Textbooks', 'Art Supplies', 'School Bags', 'Stationery Kits'],
  },
  {
    category: 'Clothing & Essentials',
    items: ['New / Good Condition Clothes', 'All Sizes (Kids & Adults)', 'Seasonal & Winter Wear', 'Blankets'],
  },
  {
    category: 'Food & Nutrition',
    items: ['Dry Rations (Rice, Dal, Flour)', 'Packed Food', 'Nutrition Kits', 'Baby Food'],
  },
  {
    category: 'Healthcare & Eco',
    items: ['Sanitary Pads', 'OTC Medicines & First Aid Kits', 'Gardening Tools', 'Compost & Eco Kits'],
  },
];

export const CERTIFICATIONS = [
  {
    title: '80G Tax Exemption Certificate',
    authority: 'Income Tax Department, Govt. of India',
    year: 'Valid',
    desc: 'Donors receive 50% tax deduction benefits under Section 80G of the Income Tax Act.',
  },
  {
    title: '12A Charitable Registration',
    authority: 'Income Tax Department, Govt. of India',
    year: 'Valid',
    desc: 'Registered non-profit charitable trust exempt from income tax on surplus applied to welfare.',
  },
  {
    title: 'CSR-1 & Corporate Compliance',
    authority: 'Ministry of Corporate Affairs',
    year: 'Active',
    desc: 'Eligible to partner with corporates for CSR-mandated education, health, and green projects.',
  },
  {
    title: 'Disability Inclusion Recognition',
    authority: 'Delhi Wheelchair Cricket Association',
    year: '2022',
    desc: 'Honored for inclusive community support and accessibility advocacy.',
  },
  {
    title: 'Humanitarian Trust Recognition',
    authority: 'HUM Manavtavadi Log Trust',
    year: '2021',
    desc: 'Recognized for pandemic relief, food security, and grassroots welfare action.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'Academic',
    title: 'Slum Education & Learning Center',
    caption: 'Volunteer teachers guiding children with foundational literacy and numeracy.',
    image: '/images/hero-education.jpg',
  },
  {
    id: 2,
    category: 'Women Empowerment',
    title: 'Vocational Sewing & Self-Reliance Hub',
    caption: 'Women building tailoring skills for financial independence and family wellbeing.',
    image: '/images/women-empowerment.jpg',
  },
  {
    id: 3,
    category: 'Healthcare',
    title: 'Menstrual Health & Medical Camp',
    caption: 'Free health consultations and sanitary pad distribution drives.',
    image: '/images/healthcare-camp.jpg',
  },
  {
    id: 4,
    category: 'Food Drive',
    title: 'Weekly Nutrition & Meal Distribution',
    caption: 'Serving hot nutritious meals and ration kits across Ghaziabad communities.',
    image: '/images/food-drive.jpg',
  },
  {
    id: 5,
    category: 'Environment',
    title: 'Green Warriors Plantation Drive',
    caption: 'Students and volunteers planting saplings for a cleaner, greener tomorrow.',
    image: '/images/green-warriors.jpg',
  },
  {
    id: 6,
    category: 'Community',
    title: 'Nttrust Volunteers & College Interns',
    caption: 'United across partner universities to create lasting grassroots impact.',
    image: '/images/about-community.jpg',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Board of Trustees',
    role: 'Governance & Strategic Oversight',
    bio: 'Guiding Nttrust since 2020 with transparent governance, 12A/80G compliance, and community-first leadership.',
  },
  {
    name: 'Education & Mentorship Fellows',
    role: 'Academic & Digital Classrooms',
    bio: 'Dedicated educators and college interns delivering free schooling and smart classroom mentorship.',
  },
  {
    name: 'Women Empowerment Leads',
    role: 'Vocational & Menstrual Health',
    bio: 'Leading 100+ annual awareness camps and vocational skill workshops across NCR.',
  },
  {
    name: 'Green Warriors & Relief Crew',
    role: 'Environment, Food & Rescue',
    bio: 'Coordinating weekly food drives, plantation campaigns, solar school projects, and animal care.',
  },
];
