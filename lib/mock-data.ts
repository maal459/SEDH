// ============================================
// Somalia Elections Data Hub - Mock Data
// ============================================

export const REGIONS = [
  "Banadir",
  "Galmudug",
  "Hirshabelle",
  "Jubaland",
  "Puntland",
  "South West",
] as const

export type Region = (typeof REGIONS)[number]

export const PARTIES = [
  { id: "tpl", name: "Tayo Political League", abbr: "TPL", color: "#418FDE" },
  { id: "udp", name: "Union for Development Party", abbr: "UDP", color: "#0D9488" },
  { id: "dpp", name: "Democratic Peoples Party", abbr: "DPP", color: "#D97706" },
  { id: "nup", name: "National Unity Party", abbr: "NUP", color: "#6366F1" },
  { id: "srp", name: "Somali Reform Party", abbr: "SRP", color: "#059669" },
  { id: "ind", name: "Independent", abbr: "IND", color: "#64748B" },
] as const

export type Party = (typeof PARTIES)[number]

// ---------- Elections ----------

export interface ElectionCycle {
  id: string
  year: number
  type: "Presidential" | "Parliamentary" | "Regional"
  status: "Completed" | "Ongoing" | "Upcoming"
  totalVoters: number
  totalVotesCast: number
  turnoutPercent: number
  registeredCandidates: number
  seats: number
}

export const ELECTION_CYCLES: ElectionCycle[] = [
  {
    id: "2024-pres",
    year: 2024,
    type: "Presidential",
    status: "Completed",
    totalVoters: 4250000,
    totalVotesCast: 2762500,
    turnoutPercent: 65,
    registeredCandidates: 14,
    seats: 1,
  },
  {
    id: "2024-parl",
    year: 2024,
    type: "Parliamentary",
    status: "Completed",
    totalVoters: 4250000,
    totalVotesCast: 2550000,
    turnoutPercent: 60,
    registeredCandidates: 387,
    seats: 275,
  },
  {
    id: "2020-parl",
    year: 2020,
    type: "Parliamentary",
    status: "Completed",
    totalVoters: 3800000,
    totalVotesCast: 2090000,
    turnoutPercent: 55,
    registeredCandidates: 312,
    seats: 275,
  },
  {
    id: "2020-pres",
    year: 2020,
    type: "Presidential",
    status: "Completed",
    totalVoters: 3800000,
    totalVotesCast: 2280000,
    turnoutPercent: 60,
    registeredCandidates: 11,
    seats: 1,
  },
  {
    id: "2016-parl",
    year: 2016,
    type: "Parliamentary",
    status: "Completed",
    totalVoters: 3200000,
    totalVotesCast: 1600000,
    turnoutPercent: 50,
    registeredCandidates: 278,
    seats: 275,
  },
]

export interface ElectionResult {
  partyId: string
  partyName: string
  abbr: string
  seatsWon: number
  votesReceived: number
  votePercent: number
  color: string
}

export const ELECTION_RESULTS_2024: ElectionResult[] = [
  { partyId: "tpl", partyName: "Tayo Political League", abbr: "TPL", seatsWon: 98, votesReceived: 884000, votePercent: 34.7, color: "#418FDE" },
  { partyId: "udp", partyName: "Union for Development Party", abbr: "UDP", seatsWon: 72, votesReceived: 637500, votePercent: 25.0, color: "#0D9488" },
  { partyId: "dpp", partyName: "Democratic Peoples Party", abbr: "DPP", seatsWon: 45, votesReceived: 382500, votePercent: 15.0, color: "#D97706" },
  { partyId: "nup", partyName: "National Unity Party", abbr: "NUP", seatsWon: 32, votesReceived: 280500, votePercent: 11.0, color: "#6366F1" },
  { partyId: "srp", partyName: "Somali Reform Party", abbr: "SRP", seatsWon: 18, votesReceived: 178500, votePercent: 7.0, color: "#059669" },
  { partyId: "ind", partyName: "Independent", abbr: "IND", seatsWon: 10, votesReceived: 187500, votePercent: 7.3, color: "#64748B" },
]

export interface RegionResult {
  region: Region
  totalVoters: number
  votesCast: number
  turnout: number
  leadingParty: string
  leadingPartyColor: string
}

export const REGION_RESULTS_2024: RegionResult[] = [
  { region: "Banadir", totalVoters: 1200000, votesCast: 840000, turnout: 70, leadingParty: "TPL", leadingPartyColor: "#418FDE" },
  { region: "Puntland", totalVoters: 750000, votesCast: 487500, turnout: 65, leadingParty: "UDP", leadingPartyColor: "#0D9488" },
  { region: "Jubaland", totalVoters: 680000, votesCast: 408000, turnout: 60, leadingParty: "TPL", leadingPartyColor: "#418FDE" },
  { region: "South West", totalVoters: 620000, votesCast: 359600, turnout: 58, leadingParty: "DPP", leadingPartyColor: "#D97706" },
  { region: "Galmudug", totalVoters: 540000, votesCast: 324000, turnout: 60, leadingParty: "NUP", leadingPartyColor: "#6366F1" },
  { region: "Hirshabelle", totalVoters: 460000, votesCast: 276000, turnout: 60, leadingParty: "UDP", leadingPartyColor: "#0D9488" },
]

export const HISTORICAL_TURNOUT = [
  { year: 2012, turnout: 42 },
  { year: 2016, turnout: 50 },
  { year: 2020, turnout: 55 },
  { year: 2024, turnout: 65 },
]

export const VOTER_DEMOGRAPHICS = {
  gender: [
    { name: "Male", value: 55, color: "#418FDE" },
    { name: "Female", value: 45, color: "#0D9488" },
  ],
  ageGroups: [
    { group: "18-24", percent: 22 },
    { group: "25-34", percent: 28 },
    { group: "35-44", percent: 24 },
    { group: "45-54", percent: 15 },
    { group: "55-64", percent: 7 },
    { group: "65+", percent: 4 },
  ],
}

// ---------- Government Profiles ----------

export interface Official {
  id: string
  name: string
  position: string
  region: Region
  party: string
  partyColor: string
  termStart: string
  termEnd: string
  gender: "Male" | "Female"
  bio: string
  initiatives: string[]
  contactEmail: string
  avatar: string
}

export const OFFICIALS: Official[] = [
  {
    id: "hassan-sheikh",
    name: "Hassan Sheikh Mohamud",
    position: "President",
    region: "Banadir",
    party: "TPL",
    partyColor: "#418FDE",
    termStart: "2024-06",
    termEnd: "2028-06",
    gender: "Male",
    bio: "Experienced leader with a strong focus on national reconciliation, security reform, and infrastructure development. Previously served as President from 2012 to 2017.",
    initiatives: ["National Security Reform", "Infrastructure Development Plan", "Anti-Corruption Commission"],
    contactEmail: "office@president.gov.so",
    avatar: "",
  },
  {
    id: "hamza-abdi",
    name: "Hamza Abdi Barre",
    position: "Prime Minister",
    region: "Jubaland",
    party: "TPL",
    partyColor: "#418FDE",
    termStart: "2024-06",
    termEnd: "2028-06",
    gender: "Male",
    bio: "A veteran politician known for championing economic reform, government efficiency, and youth empowerment programs across all federal member states.",
    initiatives: ["Economic Recovery Program", "Youth Employment Initiative", "Public Service Reform"],
    contactEmail: "office@pm.gov.so",
    avatar: "",
  },
  {
    id: "aden-nur",
    name: "Aden Nur Elmi",
    position: "Speaker of Parliament",
    region: "Galmudug",
    party: "UDP",
    partyColor: "#0D9488",
    termStart: "2024-06",
    termEnd: "2028-06",
    gender: "Male",
    bio: "Dedicated parliamentarian with over 15 years of legislative experience and a focus on democratic institution building.",
    initiatives: ["Parliamentary Modernization", "Legislative Transparency Act"],
    contactEmail: "speaker@parliament.gov.so",
    avatar: "",
  },
  {
    id: "fatima-omar",
    name: "Fatima Omar Hassan",
    position: "Minister of Education",
    region: "Banadir",
    party: "TPL",
    partyColor: "#418FDE",
    termStart: "2024-06",
    termEnd: "2028-06",
    gender: "Female",
    bio: "An education reform advocate who has led literacy campaigns and curriculum modernization efforts across Somalia.",
    initiatives: ["National Literacy Campaign", "Teacher Training Program", "Digital Schools Initiative"],
    contactEmail: "minister@education.gov.so",
    avatar: "",
  },
  {
    id: "abdirahman-yusuf",
    name: "Abdirahman Yusuf Ahmed",
    position: "Minister of Finance",
    region: "Puntland",
    party: "UDP",
    partyColor: "#0D9488",
    termStart: "2024-06",
    termEnd: "2028-06",
    gender: "Male",
    bio: "A seasoned economist with international experience in financial policy, debt management, and public revenue reform.",
    initiatives: ["Revenue Modernization", "Public Debt Strategy", "Financial Inclusion Program"],
    contactEmail: "minister@finance.gov.so",
    avatar: "",
  },
  {
    id: "amina-mohamed",
    name: "Amina Mohamed Ali",
    position: "Minister of Health",
    region: "South West",
    party: "DPP",
    partyColor: "#D97706",
    termStart: "2024-06",
    termEnd: "2028-06",
    gender: "Female",
    bio: "A public health expert who spearheaded pandemic response programs and expanded healthcare access to rural areas.",
    initiatives: ["Rural Health Expansion", "Maternal Health Program", "Disease Prevention Campaign"],
    contactEmail: "minister@health.gov.so",
    avatar: "",
  },
  {
    id: "mohamed-ali",
    name: "Mohamed Ali Farah",
    position: "Minister of Defense",
    region: "Hirshabelle",
    party: "NUP",
    partyColor: "#6366F1",
    termStart: "2024-06",
    termEnd: "2028-06",
    gender: "Male",
    bio: "Former military commander with extensive security sector experience, focused on building a professional national army.",
    initiatives: ["Military Modernization", "Border Security Enhancement", "Veterans Support Program"],
    contactEmail: "minister@defense.gov.so",
    avatar: "",
  },
  {
    id: "halima-issa",
    name: "Halima Issa Mohamud",
    position: "Minister of Foreign Affairs",
    region: "Banadir",
    party: "TPL",
    partyColor: "#418FDE",
    termStart: "2024-06",
    termEnd: "2028-06",
    gender: "Female",
    bio: "An experienced diplomat with deep expertise in regional politics, international relations, and trade negotiation.",
    initiatives: ["Diplomatic Relations Expansion", "Regional Trade Agreements", "Diaspora Engagement"],
    contactEmail: "minister@foreign.gov.so",
    avatar: "",
  },
  {
    id: "omar-hassan",
    name: "Omar Hassan Abdullahi",
    position: "Governor",
    region: "Puntland",
    party: "UDP",
    partyColor: "#0D9488",
    termStart: "2024-01",
    termEnd: "2028-01",
    gender: "Male",
    bio: "A community leader who has driven development projects including roads, schools, and water systems in Puntland.",
    initiatives: ["Puntland Infrastructure Plan", "Water Security Initiative"],
    contactEmail: "governor@puntland.gov.so",
    avatar: "",
  },
  {
    id: "sahra-ahmed",
    name: "Sahra Ahmed Warsame",
    position: "Senator",
    region: "Jubaland",
    party: "SRP",
    partyColor: "#059669",
    termStart: "2024-06",
    termEnd: "2028-06",
    gender: "Female",
    bio: "A women's rights advocate and legal scholar focused on constitutional reform and gender equality in governance.",
    initiatives: ["Gender Equality Act", "Constitutional Review Commission"],
    contactEmail: "senator.sahra@senate.gov.so",
    avatar: "",
  },
  {
    id: "abdullahi-mohamed",
    name: "Abdullahi Mohamed Nur",
    position: "MP",
    region: "Galmudug",
    party: "NUP",
    partyColor: "#6366F1",
    termStart: "2024-06",
    termEnd: "2028-06",
    gender: "Male",
    bio: "A young parliamentarian championing technology, innovation, and digital transformation in government services.",
    initiatives: ["Digital Government Strategy", "Tech Innovation Hub"],
    contactEmail: "mp.abdullahi@parliament.gov.so",
    avatar: "",
  },
  {
    id: "khadija-ali",
    name: "Khadija Ali Abdi",
    position: "MP",
    region: "South West",
    party: "DPP",
    partyColor: "#D97706",
    termStart: "2024-06",
    termEnd: "2028-06",
    gender: "Female",
    bio: "An environmental policy expert working on climate resilience, reforestation, and sustainable agriculture.",
    initiatives: ["Climate Resilience Plan", "Reforestation Program", "Sustainable Agriculture Act"],
    contactEmail: "mp.khadija@parliament.gov.so",
    avatar: "",
  },
]

// ---------- Promise Tracker ----------

export type PromiseStatus = "Not Started" | "In Progress" | "Completed" | "Delayed"

export interface TrackedPromise {
  id: string
  officialId: string
  officialName: string
  title: string
  description: string
  sector: string
  region: Region | "National"
  status: PromiseStatus
  datePromised: string
  deadline: string
  progress: number
  evidence: string
}

export const SECTORS = [
  "Education",
  "Healthcare",
  "Infrastructure",
  "Security",
  "Economy",
  "Governance",
  "Environment",
  "Technology",
] as const

export const PROMISES: TrackedPromise[] = [
  {
    id: "p1",
    officialId: "hassan-sheikh",
    officialName: "Hassan Sheikh Mohamud",
    title: "National Security Reform",
    description: "Complete overhaul of national security apparatus including military restructuring and community policing.",
    sector: "Security",
    region: "National",
    status: "In Progress",
    datePromised: "2024-07-15",
    deadline: "2026-12-31",
    progress: 40,
    evidence: "Security reform bill passed; implementation ongoing in 3 regions.",
  },
  {
    id: "p2",
    officialId: "hassan-sheikh",
    officialName: "Hassan Sheikh Mohamud",
    title: "Anti-Corruption Commission Establishment",
    description: "Create an independent anti-corruption commission with prosecutorial powers.",
    sector: "Governance",
    region: "National",
    status: "Completed",
    datePromised: "2024-07-15",
    deadline: "2025-06-30",
    progress: 100,
    evidence: "Commission established and fully operational since March 2025.",
  },
  {
    id: "p3",
    officialId: "hamza-abdi",
    officialName: "Hamza Abdi Barre",
    title: "Youth Employment Initiative",
    description: "Create 50,000 new jobs for youth aged 18-30 through public works and private sector partnerships.",
    sector: "Economy",
    region: "National",
    status: "In Progress",
    datePromised: "2024-08-01",
    deadline: "2027-06-30",
    progress: 25,
    evidence: "12,500 jobs created through public works program; private sector partnerships under negotiation.",
  },
  {
    id: "p4",
    officialId: "fatima-omar",
    officialName: "Fatima Omar Hassan",
    title: "National Literacy Campaign",
    description: "Reduce illiteracy by 30% through community learning centers and mobile education programs.",
    sector: "Education",
    region: "National",
    status: "In Progress",
    datePromised: "2024-09-01",
    deadline: "2027-12-31",
    progress: 35,
    evidence: "150 community learning centers established; 200,000 adults enrolled.",
  },
  {
    id: "p5",
    officialId: "fatima-omar",
    officialName: "Fatima Omar Hassan",
    title: "Digital Schools Initiative",
    description: "Equip 500 schools with computer labs and internet connectivity.",
    sector: "Education",
    region: "National",
    status: "In Progress",
    datePromised: "2024-09-15",
    deadline: "2027-06-30",
    progress: 20,
    evidence: "100 schools equipped; internet infrastructure being deployed to rural areas.",
  },
  {
    id: "p6",
    officialId: "abdirahman-yusuf",
    officialName: "Abdirahman Yusuf Ahmed",
    title: "Revenue Modernization",
    description: "Digitize tax collection and increase government revenue by 40% through improved compliance.",
    sector: "Economy",
    region: "National",
    status: "In Progress",
    datePromised: "2024-08-15",
    deadline: "2026-12-31",
    progress: 55,
    evidence: "Digital tax platform launched; revenue increased by 22% in first year.",
  },
  {
    id: "p7",
    officialId: "amina-mohamed",
    officialName: "Amina Mohamed Ali",
    title: "Rural Health Expansion",
    description: "Build 200 new rural health clinics and deploy 1,000 community health workers.",
    sector: "Healthcare",
    region: "National",
    status: "In Progress",
    datePromised: "2024-09-01",
    deadline: "2027-12-31",
    progress: 30,
    evidence: "60 clinics built; 350 community health workers deployed across 4 regions.",
  },
  {
    id: "p8",
    officialId: "amina-mohamed",
    officialName: "Amina Mohamed Ali",
    title: "Maternal Health Program",
    description: "Reduce maternal mortality by 50% through improved prenatal care and emergency obstetric services.",
    sector: "Healthcare",
    region: "National",
    status: "Delayed",
    datePromised: "2024-09-01",
    deadline: "2026-12-31",
    progress: 15,
    evidence: "Prenatal care guidelines updated; funding delayed for emergency services.",
  },
  {
    id: "p9",
    officialId: "mohamed-ali",
    officialName: "Mohamed Ali Farah",
    title: "Military Modernization",
    description: "Modernize and professionalize the Somali National Army with updated equipment and training.",
    sector: "Security",
    region: "National",
    status: "In Progress",
    datePromised: "2024-07-20",
    deadline: "2027-12-31",
    progress: 35,
    evidence: "New training curriculum implemented; equipment procurement contracts signed.",
  },
  {
    id: "p10",
    officialId: "omar-hassan",
    officialName: "Omar Hassan Abdullahi",
    title: "Puntland Infrastructure Plan",
    description: "Build 500km of paved roads and 3 new bridges connecting major cities in Puntland.",
    sector: "Infrastructure",
    region: "Puntland",
    status: "In Progress",
    datePromised: "2024-03-01",
    deadline: "2027-12-31",
    progress: 20,
    evidence: "120km of roads completed; first bridge construction underway.",
  },
  {
    id: "p11",
    officialId: "omar-hassan",
    officialName: "Omar Hassan Abdullahi",
    title: "Water Security Initiative",
    description: "Ensure clean water access for 500,000 people through wells and water treatment facilities.",
    sector: "Infrastructure",
    region: "Puntland",
    status: "Not Started",
    datePromised: "2024-06-01",
    deadline: "2027-06-30",
    progress: 0,
    evidence: "Environmental assessment phase; funding secured from international donors.",
  },
  {
    id: "p12",
    officialId: "sahra-ahmed",
    officialName: "Sahra Ahmed Warsame",
    title: "Gender Equality Act",
    description: "Pass comprehensive gender equality legislation mandating 30% women representation in government.",
    sector: "Governance",
    region: "National",
    status: "Delayed",
    datePromised: "2024-08-01",
    deadline: "2025-12-31",
    progress: 45,
    evidence: "Draft legislation completed; facing opposition in committee review.",
  },
  {
    id: "p13",
    officialId: "abdullahi-mohamed",
    officialName: "Abdullahi Mohamed Nur",
    title: "Digital Government Strategy",
    description: "Digitize 80% of government services for online access by citizens.",
    sector: "Technology",
    region: "National",
    status: "In Progress",
    datePromised: "2024-09-15",
    deadline: "2027-06-30",
    progress: 30,
    evidence: "National digital portal launched; 25 services now available online.",
  },
  {
    id: "p14",
    officialId: "khadija-ali",
    officialName: "Khadija Ali Abdi",
    title: "Climate Resilience Plan",
    description: "Implement climate adaptation measures including drought early warning systems and flood defenses.",
    sector: "Environment",
    region: "National",
    status: "In Progress",
    datePromised: "2024-10-01",
    deadline: "2027-12-31",
    progress: 20,
    evidence: "Drought early warning system pilot launched in 2 regions.",
  },
  {
    id: "p15",
    officialId: "khadija-ali",
    officialName: "Khadija Ali Abdi",
    title: "Reforestation Program",
    description: "Plant 10 million trees across degraded lands and establish community forestry programs.",
    sector: "Environment",
    region: "National",
    status: "Not Started",
    datePromised: "2025-01-01",
    deadline: "2028-06-30",
    progress: 0,
    evidence: "Land assessment completed; nurseries being established.",
  },
]

// ---------- Policy & Legal ----------

export interface PolicyDocument {
  id: string
  title: string
  type: "Law" | "Regulation" | "Amendment" | "Bill"
  status: "Active" | "Pending" | "Repealed"
  dateEnacted: string
  summary: string
  category: string
}

export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    id: "law-1",
    title: "Federal Elections Act 2024",
    type: "Law",
    status: "Active",
    dateEnacted: "2024-03-15",
    summary: "Comprehensive legislation governing the conduct of federal elections including voter registration, candidate eligibility, and result certification.",
    category: "Elections",
  },
  {
    id: "law-2",
    title: "Anti-Corruption Act 2025",
    type: "Law",
    status: "Active",
    dateEnacted: "2025-01-10",
    summary: "Establishes the independent anti-corruption commission with investigative and prosecutorial powers.",
    category: "Governance",
  },
  {
    id: "law-3",
    title: "Public Finance Management Act",
    type: "Law",
    status: "Active",
    dateEnacted: "2024-06-20",
    summary: "Modernizes public financial management, establishes budget transparency requirements, and creates oversight mechanisms.",
    category: "Economy",
  },
  {
    id: "bill-1",
    title: "Gender Equality Bill 2025",
    type: "Bill",
    status: "Pending",
    dateEnacted: "2025-04-01",
    summary: "Proposed legislation mandating 30% women representation in all levels of government and public institutions.",
    category: "Governance",
  },
  {
    id: "reg-1",
    title: "Electoral Commission Regulations",
    type: "Regulation",
    status: "Active",
    dateEnacted: "2024-05-01",
    summary: "Detailed operational procedures for the National Electoral Commission including observer accreditation and result tabulation.",
    category: "Elections",
  },
  {
    id: "law-4",
    title: "National Security Act 2024",
    type: "Law",
    status: "Active",
    dateEnacted: "2024-08-15",
    summary: "Restructures the national security apparatus, defines roles of security agencies, and establishes civilian oversight.",
    category: "Security",
  },
  {
    id: "amend-1",
    title: "Constitutional Amendment on Federalism",
    type: "Amendment",
    status: "Pending",
    dateEnacted: "2025-06-01",
    summary: "Proposed amendments clarifying the division of powers between federal government and member states.",
    category: "Governance",
  },
]

export interface TimelineEvent {
  id: string
  date: string
  title: string
  description: string
  type: "Election" | "Reform" | "Legislation" | "Milestone"
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  { id: "t1", date: "2024-01-15", title: "Voter Registration Opens", description: "National voter registration process begins across all 6 federal member states.", type: "Election" },
  { id: "t2", date: "2024-03-15", title: "Federal Elections Act Signed", description: "President signs the new Federal Elections Act into law.", type: "Legislation" },
  { id: "t3", date: "2024-05-01", title: "Candidate Registration Deadline", description: "Final deadline for presidential and parliamentary candidate registration.", type: "Election" },
  { id: "t4", date: "2024-06-15", title: "Parliamentary Elections", description: "Parliamentary elections held across all constituencies.", type: "Election" },
  { id: "t5", date: "2024-06-28", title: "Presidential Election", description: "Presidential election conducted with 14 candidates.", type: "Election" },
  { id: "t6", date: "2024-07-10", title: "New Government Sworn In", description: "President and cabinet ministers take oath of office.", type: "Milestone" },
  { id: "t7", date: "2024-11-01", title: "Security Reform Launched", description: "National security reform program officially launched.", type: "Reform" },
  { id: "t8", date: "2025-01-10", title: "Anti-Corruption Commission", description: "Independent anti-corruption commission established.", type: "Milestone" },
  { id: "t9", date: "2025-03-15", title: "Digital Tax Platform Launch", description: "New digital tax collection platform goes live nationwide.", type: "Reform" },
  { id: "t10", date: "2025-06-01", title: "Constitutional Review Begins", description: "Parliamentary committee begins constitutional amendment review process.", type: "Legislation" },
]

export const CIVIC_EDUCATION = [
  {
    id: "ce-1",
    title: "How to Register to Vote",
    description: "A step-by-step guide on voter registration requirements, process, and deadlines for Somali citizens.",
    category: "Voting",
  },
  {
    id: "ce-2",
    title: "Understanding the Federal System",
    description: "Learn about Somalia's federal structure, the role of federal member states, and how governance works at each level.",
    category: "Governance",
  },
  {
    id: "ce-3",
    title: "Your Rights as a Voter",
    description: "Know your rights during elections, including the right to a secret ballot, freedom from intimidation, and how to file complaints.",
    category: "Voting",
  },
  {
    id: "ce-4",
    title: "How Laws Are Made",
    description: "Understanding the legislative process from bill introduction to presidential signature.",
    category: "Legislation",
  },
  {
    id: "ce-5",
    title: "Election Observation Guide",
    description: "How domestic and international observers monitor elections and ensure transparency and fairness.",
    category: "Elections",
  },
]

// ---------- Reports & Media ----------

export interface Report {
  id: string
  title: string
  date: string
  type: "Analysis" | "Observer Report" | "Statistical" | "Policy Brief" | "Annual Report"
  topic: string
  summary: string
  pages: number
}

export const REPORTS: Report[] = [
  {
    id: "r1",
    title: "2024 General Election Analysis Report",
    date: "2024-08-15",
    type: "Analysis",
    topic: "Elections",
    summary: "Comprehensive analysis of the 2024 general election including voter turnout, regional patterns, and party performance.",
    pages: 48,
  },
  {
    id: "r2",
    title: "Election Observer Mission Final Report",
    date: "2024-09-01",
    type: "Observer Report",
    topic: "Elections",
    summary: "Independent observer mission findings on electoral integrity, procedural compliance, and recommendations.",
    pages: 32,
  },
  {
    id: "r3",
    title: "Voter Registration Statistics 2024",
    date: "2024-04-20",
    type: "Statistical",
    topic: "Voter Data",
    summary: "Detailed statistics on voter registration by region, age, and gender for the 2024 election cycle.",
    pages: 24,
  },
  {
    id: "r4",
    title: "Women in Somali Politics: Progress Report",
    date: "2025-03-08",
    type: "Analysis",
    topic: "Governance",
    summary: "Assessment of women's political participation, representation in government, and barriers to equality.",
    pages: 36,
  },
  {
    id: "r5",
    title: "Government Performance: First 100 Days",
    date: "2024-10-18",
    type: "Policy Brief",
    topic: "Governance",
    summary: "Review of the new government's policy achievements, challenges, and outlook for the first 100 days.",
    pages: 18,
  },
  {
    id: "r6",
    title: "Annual Democracy Index Report 2024",
    date: "2025-01-30",
    type: "Annual Report",
    topic: "Governance",
    summary: "Annual assessment of democratic governance indicators including transparency, accountability, and rule of law.",
    pages: 56,
  },
  {
    id: "r7",
    title: "Election Security Assessment",
    date: "2024-05-10",
    type: "Policy Brief",
    topic: "Security",
    summary: "Pre-election security assessment and recommendations for ensuring safe polling environments.",
    pages: 22,
  },
  {
    id: "r8",
    title: "Promise Tracker: Mid-Year Review",
    date: "2025-06-15",
    type: "Analysis",
    topic: "Governance",
    summary: "Mid-year review of government promise fulfillment rates across all tracked commitments.",
    pages: 28,
  },
]

// ---------- Incidents ----------

export interface Incident {
  id: string
  date: string
  title: string
  region: Region
  severity: "Low" | "Medium" | "High" | "Critical"
  type: "Procedural" | "Security" | "Legal" | "Logistical"
  description: string
  status: "Resolved" | "Under Investigation" | "Pending"
}

export const INCIDENTS: Incident[] = [
  {
    id: "i1",
    date: "2024-06-15",
    title: "Polling Station Delayed Opening",
    region: "Galmudug",
    severity: "Low",
    type: "Logistical",
    description: "3 polling stations in Galmudug region opened 2 hours late due to material delivery delays.",
    status: "Resolved",
  },
  {
    id: "i2",
    date: "2024-06-15",
    title: "Ballot Irregularity Report",
    region: "Banadir",
    severity: "Medium",
    type: "Procedural",
    description: "Reports of pre-marked ballots found at 2 polling stations in Banadir; investigation launched.",
    status: "Resolved",
  },
  {
    id: "i3",
    date: "2024-06-15",
    title: "Security Incident Near Polling Station",
    region: "Jubaland",
    severity: "High",
    type: "Security",
    description: "Armed individuals attempted to disrupt voting at a polling station; security forces intervened without casualties.",
    status: "Resolved",
  },
  {
    id: "i4",
    date: "2024-06-28",
    title: "Result Tabulation Dispute",
    region: "Hirshabelle",
    severity: "Medium",
    type: "Legal",
    description: "Two candidates filed legal challenges against result tabulation in 3 constituencies.",
    status: "Resolved",
  },
  {
    id: "i5",
    date: "2024-06-15",
    title: "Voter Intimidation Report",
    region: "South West",
    severity: "High",
    type: "Security",
    description: "Multiple reports of voter intimidation in rural areas; election observers documented incidents.",
    status: "Under Investigation",
  },
  {
    id: "i6",
    date: "2024-06-28",
    title: "Biometric System Failure",
    region: "Puntland",
    severity: "Medium",
    type: "Logistical",
    description: "Biometric voter verification systems experienced intermittent failures at 5 stations.",
    status: "Resolved",
  },
]

// ---------- Candidate Performance ----------

export interface CandidateResult {
  id: string
  name: string
  party: string
  partyColor: string
  region: Region
  position: string
  votesReceived: number
  votePercent: number
  won: boolean
}

export const CANDIDATE_RESULTS: CandidateResult[] = [
  { id: "c1", name: "Hassan Sheikh Mohamud", party: "TPL", partyColor: "#418FDE", region: "Banadir", position: "President", votesReceived: 980000, votePercent: 35.5, won: true },
  { id: "c2", name: "Ahmed Abdullahi Samatar", party: "UDP", partyColor: "#0D9488", region: "Puntland", position: "President", votesReceived: 690000, votePercent: 25.0, won: false },
  { id: "c3", name: "Said Abdirahman Hussein", party: "DPP", partyColor: "#D97706", region: "Jubaland", position: "President", votesReceived: 415000, votePercent: 15.0, won: false },
  { id: "c4", name: "Fadumo Dayib Osman", party: "NUP", partyColor: "#6366F1", region: "Banadir", position: "President", votesReceived: 303000, votePercent: 11.0, won: false },
  { id: "c5", name: "Abdi Warsame Mohamed", party: "SRP", partyColor: "#059669", region: "Galmudug", position: "President", votesReceived: 193000, votePercent: 7.0, won: false },
  { id: "c6", name: "Ismail Omar Guelleh", party: "IND", partyColor: "#64748B", region: "South West", position: "President", votesReceived: 181500, votePercent: 6.5, won: false },
]

// ---------- Statistics ----------

export const SITE_STATS = {
  totalElections: 5,
  registeredVoters: 4250000,
  electedOfficials: 276,
  trackedPromises: 15,
  policyDocuments: 7,
  publishedReports: 8,
}

export const FEATURED_UPDATES = [
  {
    id: "u1",
    title: "2024 Election Results Certified",
    description: "The National Electoral Commission has certified all results for the 2024 general elections.",
    date: "2024-07-05",
    module: "elections" as const,
  },
  {
    id: "u2",
    title: "Promise Tracker Launched",
    description: "A new transparency tool tracking 15 key government commitments across all sectors.",
    date: "2024-10-01",
    module: "promises" as const,
  },
  {
    id: "u3",
    title: "New Government Profiles Added",
    description: "Comprehensive profiles for all 12 senior government officials now available.",
    date: "2024-08-15",
    module: "profiles" as const,
  },
  {
    id: "u4",
    title: "Anti-Corruption Commission Report",
    description: "First quarterly report from the newly established Anti-Corruption Commission is now available.",
    date: "2025-04-15",
    module: "reports" as const,
  },
]
