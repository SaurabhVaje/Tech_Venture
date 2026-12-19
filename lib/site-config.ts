/**
 * Central content source for the PCU Innovation Summit website.
 * Every date, speaker, company, theme and schedule item lives here so it can
 * be edited (or swapped for a CMS / API response) without touching components.
 */

export type EventSlug = 'pitch-fest' | 'hackathon' | 'job-fair'
export type EventTone = 'blue' | 'violet' | 'cyan'

export const summit = {
  name: 'PCU Innovation Summit',
  shortName: 'PCU Summit',
  tagline: 'Where Ideas Meet Opportunity.',
  university: 'Pimpri Chinchwad University',
  universityShort: 'PCU',
  location: 'Pune, India',
  venue: 'Pimpri Chinchwad University Campus, Sate, Maval, Pune',
  dateLabel: 'February 2027 · Dates TBA',
  /** Tentative start used by the countdown. Replace once dates are final. */
  startDate: '2027-02-18T09:00:00+05:30',
  durationDays: 3,
  expectedParticipants: '8,000+',
  contact: {
    email: 'summit@pcu.edu.in',
    phone: '+91 00000 00000',
    address: 'Pimpri Chinchwad University, Sate, Maval, Pune, Maharashtra 412106',
  },
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'X (Twitter)', href: 'https://x.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
  ],
} as const

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Events', href: '/#events' },
  { label: 'Schedule', href: '/#schedule' },
  { label: 'Speakers', href: '/#speakers' },
  { label: 'Sponsors', href: '/#sponsors' },
  { label: 'FAQ', href: '/#faq' },
] as const

export type SummitEvent = {
  slug: EventSlug
  index: string
  name: string
  category: string
  heading: string
  description: string
  cta: string
  tone: EventTone
  image: string
  imageAlt: string
  day: string
  duration: string
  participation: 'team' | 'individual'
  minTeamSize: number
  maxTeamSize: number
  fee: string
  overview: string[]
  highlights: { title: string; body: string }[]
  eligibility: string[]
  format: { title: string; body: string }[]
  /** Hackathon themes / tracks. Empty list renders an "announced soon" state. */
  themes?: { title: string; body: string }[]
  rules: string[]
}

export const events: SummitEvent[] = [
  {
    slug: 'pitch-fest',
    index: '01',
    name: 'Startup Pitch Fest',
    category: 'Entrepreneurship',
    heading: 'Pitch Your Vision.',
    description:
      'Present your startup idea, receive expert mentorship and connect with investors.',
    cta: 'Explore Pitch Fest',
    tone: 'blue',
    image: '/images/event-pitch.png',
    imageAlt: 'A student founder pitching on a spotlit stage in front of a judging panel',
    day: 'Day 01',
    duration: 'Full day',
    participation: 'team',
    minTeamSize: 1,
    maxTeamSize: 4,
    fee: 'Free',
    overview: [
      'Startup Pitch Fest is the stage for student entrepreneurs and early-stage founding teams to present their ideas to mentors, investors and industry experts.',
      'Whether you are at the idea stage or already have early traction, you will receive structured feedback, mentorship and potential pathways to incubation and funding conversations.',
    ],
    highlights: [
      { title: 'Investor exposure', body: 'Pitch directly to angel investors, VCs and incubation partners.' },
      { title: 'Expert mentorship', body: 'One-on-one feedback sessions with founders and domain experts.' },
      { title: 'Incubation pathways', body: 'Shortlisted teams may be considered for incubation support.' },
      { title: 'Recognition', body: 'Top teams are recognised on the main stage on closing day.' },
    ],
    eligibility: [
      'Open to undergraduate and postgraduate students from any recognised institution.',
      'Teams of up to four members. Solo founders are welcome.',
      'Idea-stage, prototype-stage and early-revenue startups can apply.',
      'At least one team member must be present on-site on pitch day.',
    ],
    format: [
      { title: 'Application', body: 'Submit your team details and a short summary of your startup idea.' },
      { title: 'Screening', body: 'A review panel shortlists teams for the on-campus pitch rounds.' },
      { title: 'Mentor round', body: 'Shortlisted teams refine their pitch with assigned mentors.' },
      { title: 'Main stage', body: 'Final pitches to the jury, followed by Q&A and results.' },
    ],
    rules: [
      'Pitch duration and deck format will be shared with shortlisted teams.',
      'All submitted ideas must be original work of the team.',
      'The jury’s decision is final.',
    ],
  },
  {
    slug: 'hackathon',
    index: '02',
    name: '36-Hour Hackathon',
    category: 'Innovation',
    heading: 'Build Without Limits.',
    description:
      'Collaborate, innovate and create solutions to real-world challenges in a 36-hour coding marathon.',
    cta: 'Explore Hackathon',
    tone: 'violet',
    image: '/images/event-hackathon.png',
    imageAlt: 'Students coding together late at night with laptops glowing',
    day: 'Day 02 – 03',
    duration: '36 hours',
    participation: 'team',
    minTeamSize: 2,
    maxTeamSize: 4,
    fee: 'Free',
    overview: [
      'A non-stop, 36-hour build sprint where student teams design, prototype and ship solutions to real-world problems.',
      'Teams work alongside technical mentors through the night, then present working prototypes to a jury of engineers and industry leaders.',
    ],
    highlights: [
      { title: 'Real problem statements', body: 'Challenges sourced from industry and public-sector partners.' },
      { title: 'Technical mentors', body: 'Engineers on the floor through the night to unblock your team.' },
      { title: 'Ship a prototype', body: 'Leave with a working product, not just a slide deck.' },
      { title: 'Hiring visibility', body: 'Standout builders get noticed by participating companies.' },
    ],
    eligibility: [
      'Open to students from any discipline and recognised institution.',
      'Teams of two to four members.',
      'Each participant may be part of only one team.',
      'All team members must be present on-site for the full duration.',
    ],
    format: [
      { title: 'Registration', body: 'Register your team and choose a preferred track once announced.' },
      { title: 'Kick-off', body: 'Problem statements are revealed and the 36-hour clock starts.' },
      { title: 'Mentor checkpoints', body: 'Scheduled reviews with mentors to keep your build on track.' },
      { title: 'Demo & judging', body: 'Live demos to the jury, followed by results on closing day.' },
    ],
    themes: [],
    rules: [
      'All code must be written during the hackathon. Open-source libraries are allowed.',
      'Teams must bring their own laptops and chargers.',
      'Detailed judging criteria will be published with the problem statements.',
    ],
  },
  {
    slug: 'job-fair',
    index: '03',
    name: 'Job Fair',
    category: 'Career Opportunities',
    heading: 'Your Next Opportunity Starts Here.',
    description: 'Meet recruiters, explore internships and discover career opportunities.',
    cta: 'Explore Job Fair',
    tone: 'cyan',
    image: '/images/event-jobfair.png',
    imageAlt: 'A graduate shaking hands with a recruiter at a career fair booth',
    day: 'Day 03',
    duration: 'Full day',
    participation: 'individual',
    minTeamSize: 1,
    maxTeamSize: 1,
    fee: 'Free',
    overview: [
      'The Job Fair brings participating companies to campus to meet talented students for internships, full-time roles and other professional engagements.',
      'Explore company booths, attend recruiter sessions and take part in on-the-spot interactions and interviews.',
    ],
    highlights: [
      { title: 'On-campus recruiters', body: 'Meet hiring teams from startups to established enterprises.' },
      { title: 'Internships & roles', body: 'Opportunities across engineering, management, design and more.' },
      { title: 'Career sessions', body: 'Talks on resumes, interviews and building a career early.' },
      { title: 'Direct networking', body: 'Face-to-face conversations that go beyond an online application.' },
    ],
    eligibility: [
      'Open to final-year students, recent graduates and students seeking internships.',
      'Registration is individual.',
      'Carry a valid student or institutional ID and printed copies of your resume.',
    ],
    format: [
      { title: 'Register', body: 'Create your individual registration with academic details.' },
      { title: 'Prepare', body: 'Participating companies and roles are published ahead of the fair.' },
      { title: 'Attend', body: 'Visit booths, attend sessions and meet recruiters on the day.' },
      { title: 'Follow-up', body: 'Companies follow up directly with shortlisted candidates.' },
    ],
    rules: [
      'Formal or business-casual attire is recommended.',
      'Interview processes are determined by each participating company.',
      'Participation does not guarantee placement.',
    ],
  },
]

export function getEvent(slug: string) {
  return events.find((event) => event.slug === slug)
}

export const aboutStats = [
  { value: '3', label: 'Days of programming' },
  { value: '3', label: 'Flagship events' },
  { value: '8,000+', label: 'Expected participants' },
  { value: '₹0', label: 'Registration fee' },
] as const

export const audiences = [
  'Students',
  'Entrepreneurs',
  'Developers',
  'Mentors',
  'Investors',
  'Recruiters',
] as const

export type ScheduleDay = {
  day: string
  date: string
  title: string
  summary: string
  items: { time: string; title: string; event?: EventSlug }[]
}

export const schedule: ScheduleDay[] = [
  {
    day: 'Day 01',
    date: 'Date TBA',
    title: 'Ignite',
    summary: 'Entrepreneurship, networking and opening activities.',
    items: [
      { time: '09:00', title: 'Registrations & welcome' },
      { time: '10:30', title: 'Opening ceremony & keynote' },
      { time: '12:00', title: 'Startup Pitch Fest — mentor rounds', event: 'pitch-fest' },
      { time: '16:00', title: 'Pitch Fest — main stage finals', event: 'pitch-fest' },
      { time: '18:30', title: 'Founders & investors networking' },
    ],
  },
  {
    day: 'Day 02',
    date: 'Date TBA',
    title: 'Build',
    summary: 'Hackathon and innovation activities.',
    items: [
      { time: '08:30', title: 'Hackathon check-in', event: 'hackathon' },
      { time: '10:00', title: 'Problem statements revealed — clock starts', event: 'hackathon' },
      { time: '14:00', title: 'Tech talks & workshops' },
      { time: '20:00', title: 'Mentor checkpoint I', event: 'hackathon' },
      { time: '02:00', title: 'Midnight mentor checkpoint II', event: 'hackathon' },
    ],
  },
  {
    day: 'Day 03',
    date: 'Date TBA',
    title: 'Launch',
    summary: 'Presentations, recruitment and closing activities.',
    items: [
      { time: '09:00', title: 'Job Fair opens', event: 'job-fair' },
      { time: '10:00', title: 'Hackathon ends — demos to jury', event: 'hackathon' },
      { time: '13:00', title: 'Recruiter sessions & interviews', event: 'job-fair' },
      { time: '16:30', title: 'Awards & closing ceremony' },
    ],
  },
]

export type SpeakerPlaceholder = {
  category: string
  role: string
  name?: string
  organisation?: string
  image?: string
}

export const speakers: SpeakerPlaceholder[] = [
  { category: 'Startup Founder', role: 'Keynote speaker' },
  { category: 'Investor', role: 'Pitch Fest jury' },
  { category: 'Industry Professional', role: 'Panel speaker' },
  { category: 'Technical Mentor', role: 'Hackathon mentor' },
  { category: 'Recruiter', role: 'Talent acquisition lead' },
  { category: 'Startup Founder', role: 'Fireside chat' },
  { category: 'Investor', role: 'Mentor & jury' },
  { category: 'Technical Mentor', role: 'Hackathon jury' },
]

export type Company = {
  name: string
  sector: string
  description: string
  tier: 'Title Partner' | 'Hiring Partner' | 'Ecosystem Partner'
  logo?: string
}

export const companies: Company[] = [
  { name: 'Title Partner', sector: 'To be announced', description: 'Headline partner of the summit across all three events.', tier: 'Title Partner' },
  { name: 'Hiring Partner', sector: 'Technology', description: 'Recruiting for software engineering internships and graduate roles.', tier: 'Hiring Partner' },
  { name: 'Hiring Partner', sector: 'Consulting', description: 'Hiring analysts and associates across business functions.', tier: 'Hiring Partner' },
  { name: 'Hiring Partner', sector: 'Manufacturing', description: 'Opportunities in engineering, operations and supply chain.', tier: 'Hiring Partner' },
  { name: 'Hiring Partner', sector: 'Fintech', description: 'Internships in product, data and engineering.', tier: 'Hiring Partner' },
  { name: 'Ecosystem Partner', sector: 'Incubator', description: 'Supporting Pitch Fest teams with incubation pathways.', tier: 'Ecosystem Partner' },
  { name: 'Ecosystem Partner', sector: 'Cloud', description: 'Providing infrastructure credits for hackathon teams.', tier: 'Ecosystem Partner' },
  { name: 'Ecosystem Partner', sector: 'Venture Capital', description: 'Investor partner for the Pitch Fest jury.', tier: 'Ecosystem Partner' },
]

export const benefits = [
  { title: 'Industry exposure', body: 'Learn how real teams build, ship and hire — straight from the people doing it.' },
  { title: 'Mentorship', body: 'Structured time with founders, engineers and investors who have been there.' },
  { title: 'Networking', body: 'Thousands of ambitious peers, mentors and recruiters in one place.' },
  { title: 'Startup guidance', body: 'Feedback on your idea, model and pitch from people who fund startups.' },
  { title: 'Internship opportunities', body: 'Meet companies actively looking for interns across disciplines.' },
  { title: 'Career opportunities', body: 'Direct conversations with recruiters for full-time roles.' },
  { title: 'Practical innovation', body: 'Thirty-six hours of hands-on building with real problem statements.' },
] as const

export const faqs = [
  {
    q: 'How do I register?',
    a: 'Each event has its own registration. Open the event you want to join and select Register. You can register for more than one event, but each requires a separate registration.',
  },
  {
    q: 'Who is eligible to participate?',
    a: 'The summit is open to undergraduate and postgraduate students from any recognised institution. Specific eligibility for each event is listed on its detail page.',
  },
  {
    q: 'What is the maximum team size?',
    a: 'Startup Pitch Fest and the 36-Hour Hackathon allow up to four members per team. Job Fair registration is individual.',
  },
  {
    q: 'Is there a registration fee?',
    a: 'No. Registration for all three events is completely free.',
  },
  {
    q: 'How long is the summit?',
    a: 'The summit runs for three days. The hackathon itself is a continuous 36-hour event spanning Day 02 and Day 03.',
  },
  {
    q: 'Can I participate in more than one event?',
    a: 'Yes, as long as the schedules do not clash for you. Note that hackathon participants are expected to be on-site for the full 36 hours.',
  },
  {
    q: 'Will I receive a certificate?',
    a: 'Yes. All verified participants receive a digital participation certificate. Winners and finalists receive merit certificates.',
  },
] as const

export const footerLinks = [
  { label: 'Startup Pitch Fest', href: '/events/pitch-fest' },
  { label: '36-Hour Hackathon', href: '/events/hackathon' },
  { label: 'Job Fair', href: '/events/job-fair' },
  { label: 'Register', href: '/register' },
  { label: 'Schedule', href: '/#schedule' },
  { label: 'FAQ', href: '/#faq' },
] as const
