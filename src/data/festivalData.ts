import type { AgendaItem, GalleryPhoto } from '../types/festival';

export const FESTIVAL_META = {
  name: 'KWASU Tech Festival',
  edition: 'Edition 02',
  year: '2027',
  theme: 'THE BOND',
  tagline: 'Celebrating Our People, Our Journey and Our Collective Impact.',
  positioning:
    'Beyond the technology, there is a community. Beyond the achievements, there are people. And beyond every milestone, there is a bond that keeps us building.',
  unifyingMessage: 'PEOPLE. PROGRESS. CONTINUITY.',
  organiser: 'Malete Tech Forum (MTF)',
  location: 'Kwara State University, Malete, Kwara State, Nigeria',
  shortLocation: 'KWASU, Malete, Nigeria',
  website: 'https://kwasutechfestival.com.ng/',
  dates: 'April 23 and 24, 2027',
  venueStatus: 'Venue to be confirmed',
  email: 'info@kwasutechfestival.com.ng',
};

export interface PartnerLogo {
  name: string;
  src: string;
  width: number;
  height: number;
}

export const PARTNER_LOGOS: PartnerLogo[] = [
  { name: 'Farstech Hub', src: '/partners/farstech-hub.png', width: 560, height: 367 },
  { name: 'The Cybrarians', src: '/partners/the-cybrarians.png', width: 560, height: 261 },
  { name: 'EVCO', src: '/partners/evco.png', width: 560, height: 210 },
  { name: 'EF and Hult Prize', src: '/partners/ef-hult-prize.png', width: 540, height: 370 },
  { name: 'The Connected Awards', src: '/partners/connected-awards.png', width: 200, height: 122 },
  { name: 'KWASU Tech Festival', src: '/partners/kwasu-tech-festival.png', width: 345, height: 66 },
  { name: '4Herfrika', src: '/partners/4herfrika.png', width: 560, height: 159 },
  { name: 'BR', src: '/partners/br.png', width: 560, height: 555 },
  { name: 'NBO Graphics and Prints', src: '/partners/nbo-graphics.png', width: 560, height: 182 },
  { name: 'Netra Internet Hub', src: '/partners/netra-internet-hub.png', width: 560, height: 210 },
  { name: 'Scribenet', src: '/partners/scribenet.png', width: 560, height: 100 },
  { name: 'CRAFT Innovation Hub', src: '/partners/craft-innovation-hub.png', width: 537, height: 560 },
  { name: 'Sonic', src: '/partners/sonic.png', width: 560, height: 186 },
  { name: 'Kolekto', src: '/partners/kolekto.png', width: 560, height: 163 },
  { name: 'SivanPay', src: '/partners/sivanpay.png', width: 560, height: 442 },
];

export const TICKER_ITEMS = [
  '2-Day Festival',
  'THE BOND Hackathon',
  '50–75 Builders',
  'MTF Anniversary',
  'Magazine Launch',
  'Board of Trustees',
  'Tech2Root',
  'Map.KWASU',
  'Impact Report Release',
  'Panel Sessions',
  'Tech Games',
  '100% Free Entry',
];

export const VALUE_STATS = [
  { value: '2', label: 'Interconnected festival days', sub: 'Foundation & Celebration' },
  { value: '50–75', label: 'Hackathon builders', sub: '3-week multidisciplinary build' },
  { value: '5', label: 'Finalist teams on stage', sub: 'Top 3 awarded on Day Two' },
  { value: '100pt', label: 'Evaluation rubric', sub: 'Balanced innovation & impact' },
];

export const THEMATIC_PILLARS = [
  {
    title: 'People',
    description:
      'Recognising the individuals, communities, leaders, volunteers, partners, and contributors behind the ecosystem.',
    accent: 'bond' as const,
  },
  {
    title: 'Journey',
    description:
      'Reflecting on the development, challenges, milestones, and shared experiences that shaped KWASU’s tech community.',
    accent: 'mint' as const,
  },
  {
    title: 'Achievements',
    description:
      'Showcasing practical campus projects, digital transformation initiatives, innovations, and measurable contributions.',
    accent: 'gold' as const,
  },
  {
    title: 'Connections',
    description:
      'Strengthening relationships among students, alumni, institutions, industry professionals, and ecosystem stakeholders.',
    accent: 'teal' as const,
  },
  {
    title: 'Continuity',
    description:
      'Building governance, documentation, and structures that thrive beyond individual leadership tenures.',
    accent: 'coral' as const,
  },
  {
    title: 'No Keynotes, Real Dialogue',
    description:
      'Day Two intentionally replaces lectures with panel conversations, live showcases, tech games, and community demos.',
    accent: 'ink' as const,
  },
];

export const DAY_ONE_EXHIBITION = [
  {
    code: 'A',
    title: 'Tech2Root',
    category: 'Digital Inclusion',
    description:
      'Grassroots technology education, digital literacy, and capacity development, showcasing its journey, outcomes, and campus reach.',
    tag: 'Live Showcase',
  },
  {
    code: 'B',
    title: 'Map.KWASU',
    category: 'Campus Navigation',
    description:
      'A campus-focused digital mapping initiative improving access to locations and facilities across Kwara State University.',
    tag: 'Interactive Demo',
  },
  {
    code: 'C',
    title: 'MTF Magazine & Impact Report',
    category: 'Documentation',
    description:
      'Official launch of the Malete Tech Forum magazine and the impact report: Evaluating Impact: The Process and Roadmap to Continuity.',
    tag: 'Publication',
  },
  {
    code: 'D',
    title: 'Board of Trustees Inauguration',
    category: 'Governance',
    description:
      'Formal unveiling and inauguration of the MTF Board of Trustees to anchor institutional memory, accountability, and continuity.',
    tag: 'Milestone',
  },
];

export const HACKATHON_TRACKS = [
  {
    id: 'campus_innovation' as const,
    number: '01',
    title: 'Campus Innovation',
    color: 'bond' as const,
    summary:
      'Solutions addressing challenges within KWASU and university environments.',
    areas: [
      'Campus navigation',
      'Accessibility',
      'Student services',
      'Academic productivity',
      'Campus safety',
      'Institutional communication',
    ],
  },
  {
    id: 'african_solutions' as const,
    number: '02',
    title: 'African Solutions',
    color: 'teal' as const,
    summary:
      'Solutions tackling challenges affecting African communities, businesses, and institutions.',
    areas: [
      'Agriculture',
      'Financial inclusion',
      'Education',
      'Healthcare access',
      'SME development',
      'Public service delivery',
    ],
  },
  {
    id: 'open_innovation' as const,
    number: '03',
    title: 'Open Innovation',
    color: 'gold' as const,
    summary:
      'Original technology-driven solutions to emerging real-world problems.',
    areas: [
      'AI productivity',
      'Automation',
      'Assistive tech',
      'Creative technology',
      'Digital experiences',
      'Open-source tools',
    ],
  },
];

export const HACKATHON_TIMELINE = [
  {
    phase: 'Week 01',
    title: 'Registration & Orientation',
    details:
      'Public announcement, individual & team applications, skill-based matching, verification, virtual orientation, and challenge briefing.',
  },
  {
    phase: 'Week 02',
    title: 'Ideation & Validation',
    details:
      'Problem discovery, solution conceptualisation, initial project concept submissions, virtual mentorship sessions, and progress reviews.',
  },
  {
    phase: 'Week 03',
    title: 'Build & Submission',
    details:
      'Prototype development & testing, mentor check-ins, technical documentation, demo video submission, and selection of 5 finalists.',
  },
  {
    phase: 'Day Two',
    title: 'Final Showcase & Awards',
    details:
      'Live demos before the judging panel, Q&A and deliberation, announcement of the top 3 winning teams, and post-hackathon continuity.',
  },
];

export const JUDGING_RUBRIC = [
  { criterion: 'Technical implementation', weight: 20 },
  { criterion: 'Problem relevance & understanding', weight: 15 },
  { criterion: 'Innovation & originality', weight: 15 },
  { criterion: 'Effective use of AI & technology', weight: 15 },
  { criterion: 'Scalability & impact potential', weight: 15 },
  { criterion: 'User experience & accessibility', weight: 10 },
  { criterion: 'Presentation & demonstration', weight: 10 },
];

export const PANEL_AREAS = [
  {
    label: 'Panel Area 01',
    title: 'Building Sustainable Technology Communities',
    prompts: [
      'How can student tech communities stay relevant and sustainable?',
      'What structures support continuity beyond individual leaders?',
      'How can communities collaborate instead of operating in isolation?',
      'What role should institutions play in student-led innovation?',
    ],
  },
  {
    label: 'Panel Area 02',
    title: 'Artificial Intelligence & the Future of Innovation',
    prompts: [
      'How is AI changing the way people learn, work, and build?',
      'What opportunities does AI create for African innovators?',
      'How can students use AI to solve practical campus problems?',
      'What responsibilities come with building AI-powered solutions?',
    ],
  },
];

export const DAY_ONE_AGENDA: AgendaItem[] = [
  {
    id: 'd1-1',
    title: 'Arrival & Registration',
    tag: 'Welcome',
    stage: 'Main Hall',
    description: 'Reception of dignitaries, invited guests, partners, and participants.',
    tone: 'mint',
  },
  {
    id: 'd1-2',
    title: 'Opening Ceremony & Remarks',
    tag: 'Ceremony',
    stage: 'Main Hall',
    description: 'Formal opening, welcome address, and institutional remarks.',
    tone: 'bond',
  },
  {
    id: 'd1-3',
    title: 'MTF Journey & Achievement Unveiling',
    tag: 'Anniversary',
    stage: 'Main Hall',
    description: 'Story of Malete Tech Forum, evolution, programmes, and milestones.',
    tone: 'gold',
  },
  {
    id: 'd1-4',
    title: 'Digital Transformation Exhibition',
    tag: 'Exhibition',
    stage: 'Exhibition Floor',
    description: 'Interactive stations for Tech2Root, Map.KWASU, and emerging campus projects.',
    tone: 'teal',
  },
  {
    id: 'd1-5',
    title: 'MTF Magazine Launch & Impact Report',
    tag: 'Publication',
    stage: 'Main Hall',
    description:
      'Unveiling the magazine and Evaluating Impact: The Process and Roadmap to Continuity.',
    tone: 'coral',
  },
  {
    id: 'd1-6',
    title: 'Board of Trustees Inauguration',
    tag: 'Governance',
    stage: 'Main Hall',
    description: 'Formal introduction, mandate, and inauguration of the Board of Trustees.',
    tone: 'bond',
  },
  {
    id: 'd1-7',
    title: 'Goodwill Messages, Recognition & Networking',
    tag: 'Recognition',
    stage: 'Main Hall',
    description: 'Honouring builders, alumni, and partners, followed by exhibition exploration.',
    tone: 'ink',
  },
];

export const DAY_TWO_AGENDA: AgendaItem[] = [
  {
    id: 'd2-1',
    time: '9:00 – 9:30 AM',
    title: 'Arrival & Registration',
    tag: 'Check-In',
    stage: 'Festival Arena',
    description: 'Check-in for students, alumni, builders, and community guests.',
    tone: 'mint',
  },
  {
    id: 'd2-2',
    time: '9:30 – 9:45 AM',
    title: 'Festival Opening & Welcome',
    tag: 'Opening',
    stage: 'Main Stage',
    description: 'Setting the energy for Day Two: THE CELEBRATION.',
    tone: 'bond',
  },
  {
    id: 'd2-3',
    time: '9:45 – 10:45 AM',
    title: 'Panel Session One',
    tag: 'Panel',
    stage: 'Main Stage',
    description: 'Building Sustainable Technology Communities.',
    tone: 'teal',
  },
  {
    id: 'd2-4',
    time: '10:45 – 11:15 AM',
    title: 'Networking & Refreshments',
    tag: 'Community',
    stage: 'Lounge',
    description: 'Connect across communities, alumni, and ecosystem partners.',
    tone: 'gold',
  },
  {
    id: 'd2-5',
    time: '11:15 – 12:15 PM',
    title: 'Panel Session Two',
    tag: 'Panel',
    stage: 'Main Stage',
    description: 'Artificial Intelligence and the Future of Innovation.',
    tone: 'teal',
  },
  {
    id: 'd2-6',
    time: '12:15 – 1:00 PM',
    title: 'Community Showcases & Tech Games',
    tag: 'Interactive',
    stage: 'Main Stage',
    description: 'Student demos, quizzes, logic challenges, and coding games.',
    tone: 'coral',
  },
  {
    id: 'd2-7',
    time: '1:00 – 2:00 PM',
    title: 'Break & Networking',
    tag: 'Break',
    stage: 'Festival Arena',
    description: 'Explore community booths and connect with fellow builders.',
    tone: 'mint',
  },
  {
    id: 'd2-8',
    time: '2:00 – 3:45 PM',
    title: 'THE BOND Hackathon Final Showcase',
    tag: 'Flagship',
    stage: 'Main Stage',
    description: 'Five finalist teams pitch and demo live before the judging panel.',
    tone: 'bond',
  },
  {
    id: 'd2-9',
    time: '3:45 – 4:15 PM',
    title: 'Judges’ Deliberation & Audience Engagement',
    tag: 'Judging',
    stage: 'Main Stage',
    description: 'Scoring on the 100-point rubric while the crowd engages.',
    tone: 'gold',
  },
  {
    id: 'd2-10',
    time: '4:15 – 5:30 PM',
    title: 'Awards, Entertainment & Closing',
    tag: 'Celebration',
    stage: 'Main Stage',
    description: 'Top 3 teams crowned, finalist recognition, games, music, and closing.',
    tone: 'bond',
  },
];

export const ECOSYSTEM_PARTNERS = [
  { name: 'Malete Tech Forum', role: 'Organiser' },
  { name: 'Netra Internet Hub', role: 'Edition 01 Partner' },
  { name: 'Farstech Hub', role: 'Edition 01 Partner' },
  { name: 'Hult Prize KWASU', role: 'Edition 01 Community' },
  { name: 'Scribenet', role: 'Edition 01 Partner' },
  { name: 'Chowzone', role: 'Edition 01 Partner' },
  { name: '4Herfrika', role: 'Edition 01 Community' },
  { name: 'NBO Graphics & Prints', role: 'Edition 01 Partner' },
];

export const FIRST_EDITION_GALLERY: GalleryPhoto[] = [
  {
    src: '/photos/_MG_9918-1400.jpg',
    alt: 'KWASU Tech Festival Edition 01 full group photograph outside the venue',
    caption: 'The community behind Edition 01: students, organisers, alumni, and partners.',
    tag: 'Community',
  },
  {
    src: '/photos/_MG_9833-1400.jpg',
    alt: 'Three students collaborating around a laptop and phone during the festival',
    caption: 'Hands-on collaboration and problem-solving in real time.',
    tag: 'Builders',
  },
  {
    src: '/photos/_MG_9846-1400.jpg',
    alt: 'Students smiling and reviewing a laptop screen together at the festival desk',
    caption: 'Registration, mentorship, and shared energy across departments.',
    tag: 'People',
  },
  {
    src: '/photos/_MG_9842-1400.jpg',
    alt: 'Two attendees focused on a chess match during the festival games session',
    caption: 'Strategy and community play, with logic games at KWASU Tech Festival.',
    tag: 'Games',
  },
  {
    src: '/photos/_MG_9898-1400.jpg',
    alt: 'KWASU Tech Festival organisers standing in front of the Malete Tech Forum backdrop',
    caption: 'The organizing team from Malete Tech Forum powering the ecosystem.',
    tag: 'Organisers',
  },
  {
    src: '/photos/_MG_9814-1400.jpg',
    alt: 'Festival volunteers and team members wearing green lanyards and badges',
    caption: 'Volunteers and community stewards making every moment count.',
    tag: 'Volunteers',
  },
  {
    src: '/photos/_MG_9820-1400.jpg',
    alt: 'Attendee capturing memories in front of the KWASU Tech Festival welcome banner',
    caption: 'Documenting the journey and building institutional memory.',
    tag: 'Moments',
  },
  {
    src: '/photos/_MG_9890-1400.jpg',
    alt: 'Volunteers preparing refreshments together during the festival',
    caption: 'Hospitality, teamwork, and care behind the scenes.',
    tag: 'Teamwork',
  },
];

export const COMMUNITY_QUOTES = [
  {
    quote:
      '“Beyond the technology, there is a community. Beyond the achievements, there are people. And beyond every milestone, there is a bond that keeps us building.”',
    author: 'THE BOND Positioning Statement',
    role: 'KWASU Tech Festival 2027',
  },
  {
    quote:
      '“Sustainable ecosystems require continuity beyond individual leadership tenures. They need documented progress, shared ownership, and stronger relationships.”',
    author: 'Malete Tech Forum (MTF)',
    role: 'Organising Committee, KWASU',
  },
  {
    quote:
      '“A multidisciplinary hackathon designed for campus, African, and open challenges, encouraging responsible AI adoption where it genuinely solves the problem.”',
    author: 'THE BOND Hackathon Framework',
    role: '50–75 Builders · 3 Weeks · 5 Finalists',
  },
];

export const PARTICIPATION_PATHWAYS = [
  {
    id: 'attendee',
    name: 'Festival Attendee',
    price: 'Free',
    note: 'Open RSVP · All Welcome',
    popular: false,
    description:
      'Experience Day One (The Foundation), Day Two (The Celebration), panels, showcases, and games.',
    cta: 'Register Free',
    mode: 'register' as const,
    includes: [
      'Day One Anniversary & Exhibition access',
      'Day Two Panels, Games & Showcases',
      'Live BOND Hackathon Final Showcase',
      'Community networking sessions',
      'Digital event updates & date alerts',
    ],
  },
  {
    id: 'hackathon',
    name: 'BOND Hackathon',
    price: 'Free',
    note: '50–75 Builders · 3–5 per Team',
    popular: true,
    description:
      'Three-week multidisciplinary build across Campus Innovation, African Solutions, or Open Innovation.',
    cta: 'Apply for Hackathon',
    mode: 'hackathon' as const,
    includes: [
      'Individual matching or team registration',
      'Virtual mentorship across 3 weeks',
      '100-point transparent judging rubric',
      'Top 5 teams present live on Day Two',
      'Awards & recognition for top 3 teams',
    ],
  },
  {
    id: 'ecosystem',
    name: 'Partner / Exhibitor',
    price: 'Apply',
    note: 'Organisations, Alumni & Volunteers',
    popular: false,
    description:
      'Showcase a project, support the hackathon, speak on a panel, volunteer, or partner with MTF.',
    cta: 'Partner With Us',
    mode: 'partner' as const,
    includes: [
      'Exhibition booth or live demo slot',
      'Panel, mentor, or judge participation',
      'Brand recognition across festival media',
      'Access to student innovation talent',
      'Direct collaboration with MTF team',
    ],
  },
];

export const TBD_SPEAKER_SLOTS = [
  {
    role: 'Board of Trustees',
    name: 'To Be Unveiled',
    subtitle: 'Day One Inauguration',
    tag: 'Governance',
  },
  {
    role: 'Panel One Speakers',
    name: 'Announcing Soon',
    subtitle: 'Sustainable Tech Communities',
    tag: 'Panel 01',
  },
  {
    role: 'Panel Two Speakers',
    name: 'Announcing Soon',
    subtitle: 'AI & Future of Innovation',
    tag: 'Panel 02',
  },
  {
    role: 'Hackathon Judges & Mentors',
    name: 'Announcing Soon',
    subtitle: '100-Point Evaluation Panel',
    tag: 'Hackathon',
  },
];
