const img = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const projects = [
  {
    slug: 'muus-medical-city',
    title: 'MUUS MEDICAL CITY',
    category: 'HEALTHCARE',
    location: 'Ghana',
    status: 'Proposed concept',
    image: img('photo-1586773860418-d37222d8fce3'),
    description: 'A proposed large-scale healthcare development envisioned as a 3,500-bed medical city. The concept brings together healthcare facilities, medical research, pharmaceutical manufacturing and complementary visitor amenities, including a patient and visitor lounge, herbal treatment centre, media facilities, shopping mall, research institute, pharmaceutical factory and event grounds.'
  },
  {
    slug: 'liberia-ports-redevelopment',
    title: 'LIBERIA PORTS REDEVELOPMENT',
    category: 'INFRASTRUCTURE',
    location: 'Liberia',
    status: 'Proposed initiative',
    image: img('photo-1562892302-97faedd66f1c'),
    description: 'A strategic port redevelopment initiative focused on modernising port infrastructure, strengthening maritime operations and supporting trade and logistics development in Liberia. The supplied brief references a proposed 25-year operational period followed by handover to the Government of Liberia.'
  },
  {
    slug: 'benin-transport-axle-weighing',
    title: 'BENIN TRANSPORT & AXLE WEIGHING',
    category: 'TRANSPORTATION',
    location: 'Republic of Benin',
    status: 'Proposed initiative',
    image: img('photo-1519003722824-194d4455a60c'),
    description: 'A transportation infrastructure initiative involving transport systems and axle-weighing operations in the Republic of Benin. The supplied brief references a proposed 16-year operational arrangement.'
  },
  {
    slug: 'affordable-housing-development',
    title: 'AFFORDABLE HOUSING DEVELOPMENT',
    category: 'REAL ESTATE',
    location: 'Ghana',
    status: 'Proposed initiative',
    image: img('photo-1600585154340-be6161a56a0c'),
    description: 'A proposed affordable housing initiative intended to support accessible housing opportunities through strategic collaboration with relevant public-sector institutions, including the Ministry of Works and Housing.'
  },
  {
    slug: 'international-rubber-exports',
    title: 'INTERNATIONAL RUBBER EXPORTS',
    category: 'TRADE & COMMERCE',
    location: 'International markets',
    status: 'Business initiative',
    image: img('photo-1605000797499-95a51c5269ae'),
    description: 'An international commodity trading initiative focused on exporting rubber to international markets, particularly in Asia and the United States.'
  },
  {
    slug: 'sblc-trade-finance',
    title: 'SBLC TRADE FINANCE',
    category: 'TRADE & COMMERCE',
    location: 'International',
    status: 'Business initiative',
    image: img('photo-1486406146926-c627a92ad1ab'),
    description: 'A trade finance-related business initiative focused on facilitating international commercial opportunities and strategic financial partnerships.'
  }
];

export const services = [
  [
    'INFRASTRUCTURE DEVELOPMENT',
    'Supporting strategic infrastructure initiatives through project planning, development partnerships and long-term operational opportunities.'
  ],
  [
    'HEALTHCARE DEVELOPMENT',
    'Advancing healthcare infrastructure concepts through medical facilities, research environments and complementary healthcare developments.'
  ],
  [
    'REAL ESTATE & AFFORDABLE HOUSING',
    'Exploring housing and property development opportunities designed to support communities and long-term urban growth.'
  ],
  [
    'PORTS & MARITIME DEVELOPMENT',
    'Supporting port redevelopment, maritime infrastructure and operational initiatives that strengthen international trade and connectivity.'
  ],
  [
    'TRANSPORTATION & LOGISTICS',
    'Developing strategic opportunities in transportation infrastructure, logistics and axle-weighing operations.'
  ],
  [
    'INTERNATIONAL TRADE & COMMODITIES',
    'Connecting international markets through commodity trading opportunities, including rubber exports to Asia and the United States.'
  ],
  [
    'TRADE FINANCE & INVESTMENT',
    'Exploring trade finance opportunities and strategic financial partnerships that support international business transactions.'
  ],
  [
    'STRATEGIC PARTNERSHIPS',
    'Building relationships with governments, institutions, investors and private-sector organisations to advance shared development objectives.'
  ]
].map(([title, description], i) => ({ number: String(i + 1).padStart(2, '0'), title, description }));

export const team = [
  {
    name: ' HIS HIGHNESS DR. MUMUNI SEIDU',
    role: 'PRESIDENT / CHAIRMAN / CEO',
    image: img('photo-1702726771451-5da363048f2f', 800)
  },
  {
    name: 'TEAM MEMBER',
    role: 'PROFILE TO BE PROVIDED',
    image: img('photo-1629740936456-4b990c27e503', 800)
  },
  {
    name: 'TEAM MEMBER',
    role: 'PROFILE TO BE PROVIDED',
    image: img('photo-1588347300869-4e8709274b1b', 800)
  }
];

export const testimonials = [
  'Verified partner testimonial to be added with approval.',
  'Approved client or institutional feedback to be added here.',
  'A genuine project or stakeholder testimonial can be published in this space.'
];

export const articles = [
  {
    slug: 'african-healthcare-development',
    category: 'HEALTHCARE DEVELOPMENT',
    date: 'DATE TO BE ANNOUNCED',
    title: 'ENVISIONING A NEW FRONTIER IN AFRICAN HEALTHCARE DEVELOPMENT',
    subtitle: 'Exploring the vision behind the proposed MUUS Medical City.',
    image: img('photo-1519494026892-80bbd2d6fd0d'),
    body: 'The proposed MUUS Medical City concept brings together healthcare delivery, research, pharmaceutical manufacturing and complementary visitor facilities in one development vision. Further project details and milestones will be shared as they are confirmed.'
  },
  {
    slug: 'infrastructure-international-trade',
    category: 'INFRASTRUCTURE', date: 'DATE TO BE ANNOUNCED',
    title: 'STRATEGIC INFRASTRUCTURE AND THE FUTURE OF INTERNATIONAL TRADE',
    subtitle: 'The role of modern ports and transportation systems in economic development.',
    image: img('photo-1494412519320-aa613dfb7738'),
    body: 'Modern ports and effective transport networks are important links in international commerce. MUUS’s supplied brief identifies port redevelopment and transportation infrastructure as areas of interest.'
  },
  {
    slug: 'global-development-partnerships',
    category: 'INTERNATIONAL DEVELOPMENT',
    date: 'DATE TO BE ANNOUNCED',
    title: 'BUILDING GLOBAL PARTNERSHIPS FOR LONG-TERM DEVELOPMENT',
    subtitle: 'Why strategic collaboration remains essential to large-scale development initiatives.',
    image: img('photo-1521737711867-e3b97375f902'),
    body: 'Large-scale development initiatives often involve collaboration among public institutions, private organisations, investors and technical partners. MUUS’s business vision emphasises strategic relationships and international opportunities.'
  },
  {
    slug: 'transport-infrastructure',
    category: 'TRANSPORTATION',
    date: 'DATE TO BE ANNOUNCED',
    title: 'CONNECTING MARKETS THROUGH TRANSPORT INFRASTRUCTURE',
    subtitle: 'Exploring efficient transport and logistics systems.',
    image: img('photo-1519003722824-194d4455a60c'),
    body: 'MUUS has identified transport and axle-weighing opportunities in the Republic of Benin as part of its stated areas of business interest.'
  },
  {
    slug: 'international-commodity-trade',
    category: 'TRADE & COMMERCE',
    date: 'DATE TO BE ANNOUNCED',
    title: 'EXPLORING INTERNATIONAL COMMODITY TRADE OPPORTUNITIES',
    subtitle: 'Rubber exports and the importance of connecting international markets.',
    image: img('photo-1605000797499-95a51c5269ae'),
    body: 'MUUS’s supplied business brief identifies rubber exports to markets in Asia and the United States as an area of international trade interest.'
  },
  {
    slug: 'affordable-housing',
    category: 'REAL ESTATE',
    date: 'DATE TO BE ANNOUNCED',
    title: 'A VISION FOR ACCESSIBLE AND AFFORDABLE HOUSING',
    subtitle: 'Considering housing development as part of long-term community growth.',
    image: img('photo-1600585154340-be6161a56a0c'),
    body: 'Affordable housing is among the development areas identified in the MUUS brief, with an intention to explore collaboration with relevant public-sector institutions.'
  }
];

export const categories = [
  'ALL',
  'HEALTHCARE',
  'INFRASTRUCTURE',
  'REAL ESTATE',
  'TRANSPORTATION',
  'TRADE & COMMERCE'
];
