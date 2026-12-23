/**
 * Starting content for a fresh database.
 *
 * Sources: the approved design references and the current website
 * (jyothyit.ac.in, read December 2026). Links keep the current site's paths, so
 * existing bookmarks and search results keep working; paths that have not been
 * moved into the CMS yet are forwarded to LEGACY_SITE_URL (see README).
 *
 * Statistics marked `verified: false` are stored but NOT shown on the website
 * until someone confirms them and ticks "Verified" in the admin.
 *
 * `image: 'file.jpg'` refers to a file in src/seed/media, uploaded by the seed.
 */

const unverified = (source: string) => ({ verified: false, source })
const verified = (source: string) => ({ verified: true, source })
const PLACEMENT_SOURCE = 'JIT Placement Impact 2026 infographic, jyothyit.ac.in/placements (figures as on June 2026; season ongoing)'

/** File name → alt text, or [alt text, focal point Y %] to keep faces in frame when cropped. */
export const media: Record<string, string | [string, number]> = {
  'campus-main.jpg': 'Jyothy Institute of Technology campus buildings in Thataguni, Bengaluru',
  'campus-walkway.jpg': 'Students walking past the JIT academic block',
  'campus-garden.jpg': 'Landscaped garden beside the JIT academic block',
  'digital-library.jpg': 'Students working on computers in the JIT digital library',
  'athletics-teams.jpg': ['JIT men’s and women’s athletics teams, 2024–25', 35],
  'cricket-team.jpg': ['JIT men’s cricket team, 2024–25', 40],
  'archery-team.jpg': ['JIT archery team, 2024–25', 35],
  'sports-ground.jpg': 'Students playing on the JIT sports ground',
  'ncc-cadets.jpg': 'JIT NCC cadets with officers',
  'placement-cell.jpg': 'Entrance to the JIT Placement & Training Department',
  'aikyam-2k26.jpg': 'JIT students receiving first prize at AIKYAM 2K26',
  'welcome-weeks-2026.jpg': 'JIT Welcome Weeks 2026 poster',
  'logo-jit.png': 'Jyothy Institute of Technology logo',
  'emblem-sringeri.png': 'Sri Sharada Peetham, Sringeri emblem',
  'mark-nba.png': 'NBA logo',
  'mark-nirf.png': 'NIRF logo',
}

export const announcements = [
  { text: 'Admissions open for the academic year 2026–27', url: 'https://admissionsjyothyit.lsqportal.com/', order: 1 },
  { text: 'Admission Help Desk: +91 90711 17475', url: 'tel:+919071117475', order: 2 },
  { text: 'CET Code: E209 | COMEDK Code: E156', order: 3 },
  { text: 'NBA accredited: CSE, Civil, ECE and ISE', url: '/wp-content/uploads/2025/12/NBA-Accreditation-CertificateCSEISEECECIV.pdf', order: 4 },
  { text: 'JIT Welcome Weeks 2026 Batch', url: '/events/jit-welcome-weeks-2026', highlight: true, order: 5 },
]

/** Names, descriptions and paths as on the current website's Under Graduate page. */
export const departments = [
  { shortName: 'CSE', name: 'Computer Science and Engineering', slug: 'computer-science-and-engineering', summary: 'Innovating technology through Computer Science and Engineering excellence.', icon: 'cpu', image: 'digital-library.jpg', order: 1 },
  { shortName: 'AIML', name: 'Artificial Intelligence and Machine Learning', slug: 'artificial-intelligence-and-machine-learning', summary: 'AI and Machine Learning: pioneering smart solutions and transformative innovations.', icon: 'network', order: 2 },
  { shortName: 'ECE', name: 'Electronics and Communication Engineering', slug: 'electronics-and-communication-engineering', summary: 'Connecting innovations with Electronics and Communication Engineering expertise for tomorrow’s technology advancements.', icon: 'cpu', order: 3 },
  { shortName: 'ISE', name: 'Information Science and Engineering', slug: 'information-science-and-engineering', summary: 'Navigating the future with Information Science and Engineering innovations and expertise.', icon: 'globe', order: 4 },
  { shortName: 'ME', name: 'Mechanical Engineering', slug: 'mechanical-engineering', summary: 'Innovating industry and advancing technological solutions.', icon: 'building', order: 5 },
  { shortName: 'CV', name: 'Civil Engineering', slug: 'civil-engineering', summary: 'Building tomorrow’s world through innovative Civil Engineering solutions and expertise.', icon: 'building', order: 6 },
  { shortName: 'H&S', name: 'Humanities and Sciences', slug: 'humanities-and-sciences', summary: 'Nurturing versatile minds for holistic knowledge and progress.', icon: 'book', order: 7 },
].map((d) => ({ ...d, externalUrl: `/u_g_programs/${d.slug}/` }))

export const programs = [
  { title: 'Under Graduate', subtitle: 'B.E. Programs', level: 'ug', icon: 'school', url: '/under-graduate/', order: 1, description: 'Bachelor of Engineering in six disciplines, affiliated to Visvesvaraya Technological University.' },
  { title: 'Post Graduate', subtitle: 'Structural Engg. · Data Science', level: 'pg', icon: 'graduation', url: '/post-graduate/', order: 2, description: 'Postgraduate programmes in Structural Engineering and Data Science.' },
  { title: 'Doctoral', subtitle: 'Research Programs', level: 'doctoral', icon: 'network', url: '/research-program/', order: 3, description: 'Research through VTU-recognised research centres.' },
  { title: 'Research & Innovation', subtitle: 'CIIRC R&D Centre', level: 'research', icon: 'flask', url: 'http://ciirc.res.in/', order: 4, description: 'Centre for Incubation, Innovation, Research & Consultancy.' },
] as const

const rich = (...paragraphs: string[]) => ({
  root: {
    type: 'root',
    version: 1,
    direction: 'ltr',
    format: '',
    indent: 0,
    children: paragraphs.map((text) => ({
      type: 'paragraph',
      version: 1,
      direction: 'ltr',
      format: '',
      indent: 0,
      textFormat: 0,
      children: [{ type: 'text', version: 1, text, format: 0, detail: 0, mode: 'normal', style: '' }],
    })),
  },
})

/** Published stories from the current website. */
export const events = [
  {
    title: 'Inauguration of the First Year B.E. Batch 2026',
    slug: 'inauguration-day-2026',
    date: '2026-09-18T04:00:00.000Z',
    category: 'event',
    location: 'Prestige Center for Performing Arts, Bengaluru',
    excerpt:
      'JIT formally welcomed its incoming first-year Bachelor of Engineering cohort and their families, introducing them to the institution’s founding values of Dharma, Jnana and Seva.',
    content: rich(
      'On Friday, 18 September 2026, Jyothy Institute of Technology hosted the formal inauguration of its incoming first-year Bachelor of Engineering cohort (Batch 2026) at the Prestige Center for Performing Arts, Forum Mall, Konanakunte Cross, Bengaluru.',
      'Organised under the spiritual guidance of Sri Sharada Peetham, Sringeri, and the stewardship of the Jyothy Charitable Trust, the ceremony introduced students to the institution’s foundational values of “Dharma, Jnana, Seva”: righteousness, knowledge and service.',
      'The programme opened with the Nadageethe, followed by the welcome address by the Principal, an invocation and the lighting of the lamp by the chief guests and dignitaries.',
    ),
  },
  {
    title: 'JIT Welcome Weeks for the 2026 batch',
    slug: 'jit-welcome-weeks-2026',
    date: '2026-08-03T04:00:00.000Z',
    category: 'event',
    location: 'JIT campus',
    image: 'welcome-weeks-2026.jpg',
    excerpt: 'College begins for the 2026 B.E. batch on 3 August 2026, with welcome weeks of orientation and activities from 9:30 AM to 1:00 PM.',
    content: rich('A warm welcome to your new beginning. College starts for the 2026 batch on 3 August 2026, with welcome weeks running from 9:30 AM to 1:00 PM and fun activities across campus.'),
  },
  {
    title: 'Pranathi 2K26: two days of talent, creativity and togetherness',
    slug: 'pranathi-2k26',
    date: '2026-06-06T04:00:00.000Z',
    category: 'cultural',
    location: 'JIT campus',
    excerpt:
      'JIT’s annual techno-cultural fest brought together students from many departments and institutions, and was inaugurated by Kannada actor Srinath and entrepreneur Shravanan.',
    content: rich(
      'Pranathi 2K26, the annual cultural fest of Jyothy Institute of Technology, was a two-day celebration of talent, creativity and togetherness, bringing together students from various departments and institutions.',
      'The fest was inaugurated by renowned Kannada actor Srinath and entrepreneur Shravanan. Preparations began weeks in advance, with student and faculty committees planning events, venues, registrations and sponsorships.',
    ),
  },
  {
    title: 'JIT students win first prize at AIKYAM 2K26, a national-level IPR conclave',
    slug: 'aikyam-2k26-first-prize',
    date: '2026-04-16T04:00:00.000Z',
    category: 'achievement',
    location: 'RVITM, Bengaluru',
    image: 'aikyam-2k26.jpg',
    featured: true,
    excerpt: 'Pooja D K, Pooja U and Pooja K won first prize, with a cash award of ₹15,000, at AIKYAM 2K26, the National Level IPR Conclave held at RVITM, Bengaluru.',
    content: rich('At AIKYAM 2K26, the National Level IPR Conclave held at RVITM, Bengaluru, on 16 April 2026, JIT students Pooja D K, Pooja U and Pooja K won first prize with a cash award of ₹15,000.'),
  },
]

export const homepage = {
  hero: {
    eyebrow: 'Jyothy Institute of Technology',
    headline: 'Engineering Brighter',
    highlight: 'Tomorrows',
    intro:
      'A premier institution for quality engineering education, research and innovation, under the divine auspices of Sri Sharada Peetham, Sringeri.',
    images: ['campus-main.jpg', 'campus-walkway.jpg'],
    primaryCta: { label: 'Explore Programs', url: '/under-graduate/', newTab: false },
    // The campus video embedded on the current homepage.
    secondaryCta: { label: 'Watch Campus Tour', url: '/campus-life/library/', videoUrl: 'https://www.youtube.com/watch?v=xnKNFX_6z2k' },
    stats: [
      { value: '13+', label: 'Years', caption: 'of Academic Excellence', icon: 'graduation', ...verified('jyothyit.ac.in homepage: “13+ Years of History”; established 2011') },
      { value: '233', label: 'Offers', caption: '2026 batch, season ongoing', icon: 'briefcase', ...verified(PLACEMENT_SOURCE) },
      { value: '65+', label: 'Recruiters', caption: 'Actively engaged in 2026', icon: 'building', ...verified(PLACEMENT_SOURCE) },
      { value: '15', label: 'LPA', caption: 'Highest package, 2026', icon: 'chart', ...verified(PLACEMENT_SOURCE) },
      { value: '₹15+', label: 'Crore', caption: 'in Research & Innovation', icon: 'users', ...unverified('Design reference only: confirm with the research office before publishing') },
      { value: '46+', label: 'Startups', caption: 'From Our Incubation Ecosystem', icon: 'rocket', ...unverified('Design reference only: confirm with AIC-JITF before publishing') },
    ],
  },
  quickLinks: {
    enabled: true,
    items: [
      { label: 'Achievements & Ranking', url: '/acheviments-and-ranking/', icon: 'trophy' },
      { label: 'Research & Patents', url: '/research-articles-and-patents/', icon: 'flask' },
      { label: 'IQAC', url: '/iqac/', icon: 'shield' },
      { label: 'Grievance Registration', url: '/grievance-registration/', icon: 'headset' },
      { label: 'JIT Prospectus', url: '/wp-content/uploads/2026/06/JIT-Brochure.pdf', icon: 'book', newTab: true },
      { label: 'Education Loan', url: 'https://pmvidyalaxmi.co.in/', icon: 'coins', newTab: true },
    ],
  },
  about: {
    enabled: true,
    eyebrow: 'About JIT',
    heading: 'Empowering Knowledge, Transforming Futures',
    body: 'Jyothy Institute of Technology (JIT), governed by the Jyothy Charitable Trust, is affiliated to Visvesvaraya Technological University and approved by AICTE. Since 2011 it has grown on a 12-acre campus in Bengaluru into an institution recognised for learning and research excellence.',
    strengths: [
      { label: 'Industry-Relevant Learning', icon: 'layers' },
      { label: 'Research & Innovation', icon: 'flask' },
      { label: 'Values & Excellence', icon: 'star' },
    ],
    cta: { label: 'Know More About Us', url: '/about-us/about-jit/' },
    images: ['digital-library.jpg', 'campus-walkway.jpg', 'athletics-teams.jpg'],
    videoUrl: 'https://www.youtube.com/watch?v=xnKNFX_6z2k',
  },
  programs: {
    enabled: true,
    eyebrow: 'Programs',
    heading: 'Explore Our Programs',
    viewAll: { label: 'View All Programs', url: '/under-graduate/' },
  },
  departments: {
    enabled: true,
    eyebrow: 'Departments',
    heading: 'Discover Our Engineering Departments',
    intro: 'A diverse range of cutting-edge departments fostering innovation, research and industry-ready skills.',
    cta: { label: 'Explore Departments', url: '/departments' },
  },
  campusLife: {
    enabled: true,
    eyebrow: 'Campus Life',
    heading: 'A Vibrant & Inclusive Campus Experience',
    intro:
      'Beyond academics, JIT offers a dynamic campus life with student clubs, technical chapters, sports, cultural events and social outreach.',
    image: 'athletics-teams.jpg',
    items: [
      { label: 'Clubs & Societies', icon: 'users', url: '/cultural-club/', image: 'archery-team.jpg' },
      { label: 'Events & Fest', icon: 'calendar', url: '/events', image: 'sports-ground.jpg' },
      { label: 'Sports', icon: 'sports', url: '/campus-life/sports/', image: 'cricket-team.jpg' },
      { label: 'Student Incubation', icon: 'rocket', url: '/student-incubations-on-campus/' },
      { label: 'NSS', icon: 'heart', url: '/social-outreach/nss/' },
      { label: 'NCC', icon: 'flag', url: '/ncc/', image: 'ncc-cadets.jpg' },
    ],
  },
  placements: {
    enabled: true,
    eyebrow: 'Placements & Achievements',
    heading: 'Careers that begin on campus',
    intro:
      'The Placement & Training Department and Career Development Cell connect students with recruiters across technology, consulting, core engineering and infrastructure. Figures for the 2026 batch, as on June 2026, with the season still ongoing.',
    image: 'placement-cell.jpg',
    stats: [
      { value: '233', label: 'Total offers released', icon: 'briefcase', ...verified(PLACEMENT_SOURCE) },
      { value: '182', label: 'Students placed', icon: 'users', ...verified(PLACEMENT_SOURCE) },
      { value: '15 LPA', label: 'Highest package', icon: 'trophy', ...verified(PLACEMENT_SOURCE) },
      { value: '74%', label: 'Overall placement', icon: 'chart', ...verified(PLACEMENT_SOURCE) },
    ],
    highlights: [
      { title: 'Placement training', text: 'Aptitude, communication and interview preparation through the year.', icon: 'briefcase' },
      { title: 'Internships', text: '180 internships created for the 2026 batch alongside full-time offers.', icon: 'building' },
      { title: 'Skill training', text: 'Jyothy Skill Labs and a Centre of Excellence in Cyber Security.', icon: 'layers' },
      { title: 'Career guidance', text: 'Mentoring for higher studies, entrepreneurship and campus recruitment.', icon: 'lightbulb' },
    ],
    recruiters: [
      'Infosys', 'IBM', 'Deloitte', 'Siemens', 'ITC Infotech', 'Unisys', 'Boeing', 'Johnson Controls', 'Holtek Semiconductor', 'NCR Atleos',
      'AgilePoint', 'DeltaX', 'vtiger', 'Sylark Drones', 'Shyena Solutions', 'Ebenus', 'Rocket Genie', 'SmartED', 'Learnflu', 'Commonwealth Bank', 'MEIL', 'Lodha',
    ].map((name) => ({ name })),
    cta: { label: 'Visit the placement cell', url: '/placements/' },
  },
  news: { enabled: true, eyebrow: 'News & Events', heading: 'Life at JIT, as it happens', limit: 4 },
  admissions: {
    enabled: true,
    eyebrow: 'Admissions 2026–27',
    heading: 'Begin your engineering journey at JIT',
    body: 'Embark on your educational journey with us and become the hero of your academic story. Our admissions team is here to guide you through every step.',
    image: 'campus-garden.jpg',
    applyCta: { label: 'Apply Online', url: 'https://admissionsjyothyit.lsqportal.com/', newTab: true },
    prospectus: { label: 'Download Prospectus', url: '/wp-content/uploads/2026/06/JIT-Brochure.pdf' },
    facts: [
      { label: 'CET code', value: 'E209' },
      { label: 'COMEDK code', value: 'E156' },
      { label: 'Admission help desk', value: '+91 90711 17475' },
    ],
  },
  meta: {
    title: 'Jyothy Institute of Technology, Bengaluru',
    description:
      'Jyothy Institute of Technology (JIT), Bengaluru: engineering education, research and innovation under the divine auspices of Sri Sharada Peetham, Sringeri. Affiliated to VTU, approved by AICTE.',
  },
}

const nbaCertificate = '/wp-content/uploads/2025/12/NBA-Accreditation-CertificateCSEISEECECIV.pdf'

export const header = {
  announcementLabel: 'Announcements',
  peetamLink: { label: 'About Sharadha Peetham', url: 'https://www.sringeri.net/history', newTab: true },
  patron: { title: 'Sri Sharada Peetham, Sringeri', subtitle: 'Divine Auspices & Blessings', url: 'https://www.sringeri.net/history', emblem: 'emblem-sringeri.png' },
  badges: [
    { mark: 'NBA', title: 'Accredited', subtitle: 'CSE · CV · ECE · ISE', tone: 'blue', logo: 'mark-nba.png', url: nbaCertificate },
    { mark: 'nirf', title: 'Innovation', subtitle: 'Band 101–150 (2023)', tone: 'navy', logo: 'mark-nirf.png', url: '/nirf/' },
    { mark: 'QS', title: 'I·GAUGE', subtitle: 'Rated institution', tone: 'navy', url: '/wp-content/uploads/2024/04/QSIGAUGE.pdf' },
  ],
  quickPortals: [
    { label: 'Student Login', url: 'https://zudent.rovelabs.com/', newTab: true },
    { label: 'Employee Login', url: 'https://academics.rovelabs.com/', newTab: true },
    { label: 'Alumni Registration', url: '/alumini-registration/' },
    { label: 'Fees Structure', url: '/wp-content/uploads/2026/07/FEE-STRUCTURE-JIT.pdf', newTab: true },
  ],
  helpline: { phone: '+91 90711 17475', note: 'CET: E209 · COMEDK: E156' },
  applyLink: { label: 'Apply Online', url: 'https://admissionsjyothyit.lsqportal.com/', newTab: true },
}

type Link = { label: string; url: string; newTab?: boolean; description?: string; group?: string }

/** The current website's main menu, regrouped into the eight top-level items of the new design. */
export const navItems: {
  label: string
  url: string
  showInCompact?: boolean
  children?: Link[]
  feature?: { title: string; text: string; label: string; url: string; image?: string }
}[] = [
  { label: 'Home', url: '/', showInCompact: true },
  {
    label: 'About Us',
    url: '/about-us/',
    showInCompact: true,
    children: [
      { label: 'About JIT', url: '/about-us/about-jit/', group: 'Institution' },
      { label: 'JCT', url: '/about-us/jct/', group: 'Institution', description: 'Jyothy Charitable Trust' },
      { label: 'About Acharyas', url: '/about-sannidhanam/', group: 'Institution' },
      { label: 'President’s Message', url: '/faculty/guru-seva-niratashri-p-a-murali/', group: 'Institution' },
      { label: 'Principal’s Desk', url: '/about-us/principals-desk/', group: 'Institution' },
      { label: 'Board of Trustees', url: '/board-of-trustees/', group: 'Governance' },
      { label: 'Governing Council Members', url: '/about-us/governing-council-members/', group: 'Governance' },
      { label: 'Office Staff', url: '/about-us/office-staff/', group: 'Governance' },
      { label: 'Quality Policy', url: '/about-us/quality-policy/', group: 'Governance' },
      { label: 'Admission Policy', url: '/about-us/admission-policy/', group: 'Governance' },
      { label: 'Mandatory Disclosure', url: '/wp-content/uploads/2026/06/MANDATORY-DISCLOSURE-2025-26.pdf', group: 'Disclosures', newTab: true },
      { label: 'Approvals', url: '/about-us/approvals/', group: 'Disclosures' },
      { label: 'Balance Sheet', url: '/balance-sheet/', group: 'Disclosures' },
      { label: 'Service Rules', url: '/wp-content/uploads/2026/08/JIT_Service_and_Conduct_Rules_2026.pdf', group: 'Disclosures', newTab: true },
    ],
    feature: {
      title: 'Under the divine auspices of Sri Sharada Peetham, Sringeri',
      text: 'Founded in 2011 by Dr. B.N.V. Subrahmanya and governed by the Jyothy Charitable Trust.',
      label: 'About JIT',
      url: '/about-us/about-jit/',
      image: 'campus-main.jpg',
    },
  },
  {
    label: 'Programs',
    url: '#',
    showInCompact: true,
    children: [
      { label: 'Under Graduate', url: '/under-graduate/', description: 'B.E. programmes' },
      { label: 'Post Graduate', url: '/post-graduate/', description: 'Structural Engineering · Data Science' },
      { label: 'Research Program', url: '/research-program/', description: 'Doctoral research' },
      { label: 'Centre of Excellence', url: '/center-of-excelence/' },
      { label: 'Skill Training', url: '/skill-training/' },
    ],
  },
  { label: 'Departments', url: '/departments', showInCompact: true },
  {
    label: 'Admissions',
    url: '#',
    showInCompact: true,
    children: [
      { label: 'Apply Online', url: 'https://admissionsjyothyit.lsqportal.com/', newTab: true },
      { label: 'Admission Policy', url: '/about-us/admission-policy/' },
      { label: 'Fees Structure', url: '/wp-content/uploads/2026/07/FEE-STRUCTURE-JIT.pdf', newTab: true },
      { label: 'JIT Prospectus', url: '/wp-content/uploads/2026/06/JIT-Brochure.pdf', newTab: true },
      { label: 'Education Loan (PM-Vidyalaxmi)', url: 'https://pmvidyalaxmi.co.in/', newTab: true },
    ],
  },
  { label: 'Placements', url: '/placements/', showInCompact: true },
  {
    label: 'Campus Life',
    url: '#',
    children: [
      { label: 'Library', url: '/campus-life/library/', group: 'On campus' },
      { label: 'Hostel', url: '/campus-life/hostel/', group: 'On campus' },
      { label: 'Transportation', url: '/campus-life/transportation/', group: 'On campus' },
      { label: 'Cafeteria', url: '/campus-life/cafeteria-and-coffee-day/', group: 'On campus' },
      { label: 'Health Center', url: '/health%20center/', group: 'On campus' },
      { label: 'Student Support', url: '/campus-life/student-support/', group: 'On campus' },
      { label: 'Sports', url: '/campus-life/sports/', group: 'Activities' },
      { label: 'Cultural Club', url: '/cultural-club/', group: 'Activities' },
      { label: 'Creativity Club', url: '/creativity-club/', group: 'Activities' },
      { label: 'Photography Club', url: '/photography-club/', group: 'Activities' },
      { label: 'Language Club', url: '/language-club/', group: 'Activities' },
      { label: 'SEA-Aero Club', url: '/sea-aero-club/', group: 'Activities' },
      { label: 'Robotics Club', url: '/robotics-club/', group: 'Activities' },
      { label: 'NCC', url: '/ncc/', group: 'Social outreach' },
      { label: 'NSS', url: '/social-outreach/nss/', group: 'Social outreach' },
      { label: 'Unnat Bharath', url: '/social-outreach/unnat-bharath/', group: 'Social outreach' },
      { label: 'College Magazine', url: '/college-magazines/', group: 'Social outreach' },
      { label: 'JIT Blogs', url: '/campus-life/j-blog/', group: 'Social outreach' },
    ],
    feature: { title: 'Life beyond the classroom', text: 'Clubs, technical chapters, sports and cultural fests.', label: 'Sports at JIT', url: '/campus-life/sports/', image: 'athletics-teams.jpg' },
  },
  {
    label: 'Explore More',
    url: '#',
    children: [
      { label: 'News & Events', url: '/events', group: 'Events' },
      { label: 'Inauguration Day 2026', url: '/inauguration-day-2026/', group: 'Events' },
      { label: 'Pranathi', url: '/pranathi_fest/', group: 'Events' },
      { label: 'Kala Milana', url: '/kala-milana/', group: 'Events' },
      { label: 'Hackathon', url: '/hackathon/', group: 'Events' },
      { label: 'Gameathon', url: '/gameathon/', group: 'Events' },
      { label: 'Robothon', url: '/robothon/', group: 'Events' },
      { label: 'eYantra', url: '/eyantra/', group: 'Events' },
      { label: 'Enigma', url: '/enigma/', group: 'Events' },
      { label: 'CSI Student Chapter', url: '/csi-student-chapter/', group: 'Events' },
      { label: 'IEEE', url: '/ieee/', group: 'Events' },
      { label: 'Accreditation', url: '/accreditation/', group: 'Quality & research' },
      { label: 'IQAC', url: '/iqac/', group: 'Quality & research' },
      { label: 'Achievements & Ranking', url: '/acheviments-and-ranking/', group: 'Quality & research' },
      { label: 'Research Articles & Patents', url: '/research-articles-and-patents/', group: 'Quality & research' },
      { label: 'CIIRC R&D Centre', url: 'http://ciirc.res.in/', group: 'Quality & research', newTab: true },
      { label: 'Student Incubations', url: '/student-incubations-on-campus/', group: 'Quality & research' },
      { label: 'AIC-JITF Startup Ecosystem', url: 'http://aicjitf.org/', group: 'Quality & research', newTab: true },
      { label: 'Alumni Office Bearers', url: '/alumni-office-bearers/', group: 'Alumni' },
      { label: 'Alumni Registration', url: '/alumini-registration/', group: 'Alumni' },
      { label: 'Alumni Events', url: '/alumni-events/', group: 'Alumni' },
      { label: 'Contact Us', url: '/contact-us/', group: 'Alumni' },
    ],
  },
]

export const footer = {
  description:
    'Jyothy Institute of Technology (JIT), Bengaluru, is a premier engineering institution affiliated to VTU and approved by AICTE, dedicated to academic excellence, research, innovation and holistic student development under the divine auspices of Sri Sharada Peetham, Sringeri.',
  showDepartments: true,
  columns: [
    {
      title: 'Quick Links',
      links: [
        { label: 'About JIT', url: '/about-us/about-jit/' },
        { label: 'Under Graduate', url: '/under-graduate/' },
        { label: 'Post Graduate', url: '/post-graduate/' },
        { label: 'Placements', url: '/placements/' },
        { label: 'News & Events', url: '/events' },
        { label: 'Contact Us', url: '/contact-us/' },
      ],
    },
    {
      title: 'Accreditation & Portals',
      links: [
        { label: 'Accreditation', url: '/accreditation/' },
        { label: 'IQAC', url: '/iqac/' },
        { label: 'NIRF', url: '/nirf/' },
        { label: 'Student Login', url: 'https://zudent.rovelabs.com/', newTab: true },
        { label: 'Employee Login', url: 'https://academics.rovelabs.com/', newTab: true },
        { label: 'Alumni Registration', url: '/alumini-registration/' },
      ],
    },
  ],
  legalLinks: [
    { label: 'Privacy Policy', url: '/wp-content/uploads/2024/05/Privacy-Policy-JYIT.pdf', newTab: true },
    { label: 'Terms of Use', url: '/wp-content/uploads/2024/05/Terms-of-Service-JYIT.pdf', newTab: true },
    { label: 'Refund Policy', url: '/wp-content/uploads/2024/05/Refund-Policy-JYIT.pdf', newTab: true },
    { label: 'Mandatory Disclosures', url: '/wp-content/uploads/2026/06/MANDATORY-DISCLOSURE-2025-26.pdf', newTab: true },
  ],
  copyright: 'Jyothy Institute of Technology',
}

export const siteSettings = {
  siteName: 'Jyothy Institute of Technology',
  shortName: 'JIT',
  logo: 'logo-jit.png',
  social: [
    { platform: 'facebook', url: 'https://www.facebook.com/share/1CqyTJsfjd/' },
    { platform: 'instagram', url: 'https://www.instagram.com/jyothyitofficial/' },
    { platform: 'x', url: 'https://x.com/jit__official' },
    { platform: 'linkedin', url: 'https://www.linkedin.com/in/jyothy-institute-of-technology-jit' },
  ],
  contact: {
    address: 'Pipeline Road, near Ravi Shankar Guruji Ashram,\nThataguni, off Kanakapura Road,\nBengaluru, Karnataka 560082',
    mapUrl: 'https://maps.google.com/?q=Jyothy+Institute+of+Technology,+Thataguni,+Bengaluru+560082',
    phones: [
      { label: 'Admissions', number: '+91 90711 17475' },
      { label: 'Admissions', number: '+91 99005 29066' },
      { label: 'General enquiry (reception)', number: '+91 95354 23635' },
    ],
    emails: [
      { label: 'General', email: 'info@jyothyit.ac.in' },
      { label: 'Principal', email: 'principal@jyothyit.ac.in' },
    ],
  },
  seo: {
    title: 'Jyothy Institute of Technology, Bengaluru',
    description: 'Engineering education, research and innovation in Bengaluru, under the divine auspices of Sri Sharada Peetham, Sringeri. Affiliated to VTU, approved by AICTE.',
  },
}
