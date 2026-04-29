import {
  ShoppingBag,
  Coffee,
  HeartPulse,
  Package,
  GraduationCap,
  Laptop,
  type LucideIcon,
} from "lucide-react";

export interface Job {
  company: string;
  title: string;
  location: string;
  pay: string;
  desc: string;
  tag?: string;
  link: string;
}

export interface JobCategory {
  slug: string;
  name: string;
  short: string;
  blurb: string;
  icon: LucideIcon;
  jobs: Job[];
}

export const JOB_CATEGORIES: JobCategory[] = [
  {
    slug: "retail",
    name: "Retail & Customer Service",
    short: "Storefront roles with growth and benefits",
    blurb:
      "PNW retailers known for strong wages, employee benefits, and clear paths from part-time roles into full-time leadership. Great for students balancing school and work.",
    icon: ShoppingBag,
    jobs: [
      {
        company: "REI Co-op",
        title: "Retail Sales Specialist",
        location: "Seattle, WA",
        pay: "$18–$21/hr + benefits",
        desc: "Customer-facing role in outdoor retail. Flexible scheduling, generous employee discount, and great culture for student employees.",
        tag: "Part-time Friendly",
        link: "https://rei.com/jobs",
      },
      {
        company: "T-Mobile",
        title: "Customer Experience Associate",
        location: "PNW · Multiple Locations",
        pay: "$17–$20/hr + commission",
        desc: "Help customers in retail stores. Paid training, full benefits from day one, and clear paths into corporate roles.",
        tag: "Entry-level",
        link: "https://t-mobile.com/careers",
      },
      {
        company: "Costco Wholesale",
        title: "Front End / Member Service",
        location: "Issaquah, WA",
        pay: "$19.50–$25/hr + bonuses",
        desc: "Industry-leading wages, full benefits, and one of the best paths from cashier to management in the country.",
        tag: "Top Wages",
        link: "https://costco.com/jobs.html",
      },
      {
        company: "Trader Joe's",
        title: "Crew Member",
        location: "Multiple Locations · WA",
        pay: "$19–$23/hr + raises",
        desc: "Friendly, fast-paced grocery work with regular raises, profit-sharing, and a great culture for student employees.",
        tag: "Part-time Friendly",
        link: "https://traderjoes.com/home/careers",
      },
      {
        company: "Nordstrom",
        title: "Sales & Stock Associate",
        location: "Seattle, WA",
        pay: "$18–$22/hr + commission",
        desc: "Style and customer service role. Strong leadership pipeline and merit-based promotion across stores nationally.",
        tag: "Commission",
        link: "https://careers.nordstrom.com",
      },
    ],
  },
  {
    slug: "food-hospitality",
    name: "Food Service & Hospitality",
    short: "Cafés, restaurants, and event venues",
    blurb:
      "Flexible roles built for student schedules — many with tuition assistance, healthcare, and meaningful customer connection.",
    icon: Coffee,
    jobs: [
      {
        company: "Starbucks",
        title: "Barista / Shift Supervisor",
        location: "Multiple Locations · PNW",
        pay: "$17–$22/hr + tuition benefit",
        desc: "Starbucks offers full tuition coverage through ASU Online for all partners (employees) working 20+ hrs/week. Excellent for students.",
        tag: "Free College",
        link: "https://starbucks.com/careers",
      },
      {
        company: "Marriott Seattle",
        title: "Front Desk Agent",
        location: "Seattle, WA",
        pay: "$20–$24/hr + benefits",
        desc: "Hospitality role at downtown Seattle hotel. Travel discounts, predictable schedules, and clear management paths.",
        tag: "Hospitality",
        link: "https://careers.marriott.com",
      },
      {
        company: "Pike Place Market",
        title: "Vendor Crew & Stall Staff",
        location: "Seattle, WA",
        pay: "$18–$22/hr",
        desc: "Working with independent vendors at the iconic Pike Place Market. Fast-paced, customer-facing roles for outgoing students.",
        tag: "Iconic Spot",
        link: "https://pikeplacemarket.org",
      },
      {
        company: "Dick's Drive-In",
        title: "Crew Member",
        location: "Seattle, WA",
        pay: "$20/hr + scholarship eligibility",
        desc: "Beloved Seattle burger chain offers above-market wages, healthcare, and a $25,000 scholarship for employees.",
        tag: "Scholarship Perk",
        link: "https://ddir.com/employment",
      },
      {
        company: "Salt & Straw",
        title: "Scoop & Counter Crew",
        location: "Seattle / Portland",
        pay: "$18–$21/hr + tips",
        desc: "Craft ice cream brand offering flexible part-time roles, full benefits at 30+ hours, and a great team culture.",
        tag: "Tips",
        link: "https://saltandstraw.com/jobs",
      },
    ],
  },
  {
    slug: "healthcare-support",
    name: "Healthcare Support",
    short: "Front-desk, patient services, and care roles",
    blurb:
      "Entry-level positions inside the largest PNW health systems — a strong on-ramp into nursing, allied health, or hospital administration careers.",
    icon: HeartPulse,
    jobs: [
      {
        company: "UW Medicine",
        title: "Patient Services Representative",
        location: "Seattle, WA",
        pay: "$20–$24/hr",
        desc: "Front-desk and administrative role within a leading academic health system. Excellent entry point for healthcare careers.",
        tag: "Healthcare On-ramp",
        link: "https://uwmedicine.org/jobs",
      },
      {
        company: "Swedish Medical Center",
        title: "Nursing Assistant (CNA)",
        location: "Seattle, WA",
        pay: "$22–$26/hr + benefits",
        desc: "Direct patient care role for certified nursing assistants. Tuition assistance for students pursuing RN or other clinical paths.",
        tag: "Tuition Help",
        link: "https://swedish.org/careers",
      },
      {
        company: "Providence Health",
        title: "Medical Office Assistant",
        location: "Renton, WA",
        pay: "$19–$23/hr + benefits",
        desc: "Front-office role at clinics across the Providence network. No experience required; on-the-job training provided.",
        tag: "No Experience",
        link: "https://providence.jobs",
      },
      {
        company: "Kaiser Permanente",
        title: "Pharmacy Tech Trainee",
        location: "Renton, WA",
        pay: "$21–$25/hr",
        desc: "Paid training program for entry-level pharmacy technician role. Pathway into licensed pharmacy careers.",
        tag: "Paid Training",
        link: "https://kp.org/careers",
      },
      {
        company: "Seattle Children's",
        title: "Patient Care Tech",
        location: "Seattle, WA",
        pay: "$22–$26/hr",
        desc: "Direct patient care alongside nurses at a top pediatric hospital. Strong support for first-gen and BIPOC entry into healthcare.",
        tag: "Pediatric",
        link: "https://seattlechildrens.org",
      },
    ],
  },
  {
    slug: "logistics-warehouse",
    name: "Logistics & Warehouse",
    short: "Fulfillment, delivery, and operations",
    blurb:
      "Steady, well-paid roles with same-day pay options, day-one benefits, and tuition assistance — common entry points into supply chain careers.",
    icon: Package,
    jobs: [
      {
        company: "Amazon",
        title: "Fulfillment Associate",
        location: "Kent / Renton / Sumner",
        pay: "$18–$22/hr + benefits day 1",
        desc: "Warehouse and logistics roles with health insurance from day one and Career Choice tuition program covering college costs.",
        tag: "Day-1 Benefits",
        link: "https://amazon.jobs/warehouse-jobs",
      },
      {
        company: "FedEx Ground",
        title: "Package Handler",
        location: "Auburn / Tukwila, WA",
        pay: "$19–$23/hr + tuition",
        desc: "Part-time and full-time package handling roles with up to $5,250/yr in tuition reimbursement.",
        tag: "Tuition",
        link: "https://careers.fedex.com",
      },
      {
        company: "UPS",
        title: "Package Handler / Driver Helper",
        location: "Tukwila, WA",
        pay: "$21–$25/hr + benefits",
        desc: "Strong union jobs with full healthcare and college tuition benefits through UPS Earn & Learn for part-time employees.",
        tag: "Union",
        link: "https://upsjobs.com",
      },
      {
        company: "Costco Wholesale",
        title: "Warehouse Stocker",
        location: "Multiple Locations · WA",
        pay: "$20.50–$26/hr + bonuses",
        desc: "Industry-leading wages and benefits even at part-time. Stable, predictable schedules and clear advancement.",
        tag: "Top Pay",
        link: "https://costco.com/jobs.html",
      },
      {
        company: "Boeing",
        title: "Manufacturing Production Operator",
        location: "Renton / Everett, WA",
        pay: "$23–$32/hr + benefits",
        desc: "Entry-level manufacturing roles with paid training, healthcare, and a defined pathway into skilled production careers.",
        tag: "Aerospace",
        link: "https://jobs.boeing.com",
      },
    ],
  },
  {
    slug: "education-mentorship",
    name: "Education & Mentorship",
    short: "Tutors, paraeducators, and youth programs",
    blurb:
      "Make a real difference while earning income. These roles often work around school schedules and reward students who want to give back.",
    icon: GraduationCap,
    jobs: [
      {
        company: "Seattle Public Schools",
        title: "Paraeducator / Classroom Aide",
        location: "Seattle, WA",
        pay: "$19–$23/hr",
        desc: "Support teachers in classrooms across Seattle. No degree required. Strong path to becoming a credentialed teacher.",
        tag: "No Degree Needed",
        link: "https://seattleschools.org/careers",
      },
      {
        company: "YMCA of Greater Seattle",
        title: "Youth Program Counselor",
        location: "Seattle, WA",
        pay: "$18–$21/hr + free membership",
        desc: "After-school and summer youth programming. Free YMCA membership and flexible hours for students.",
        tag: "Free Membership",
        link: "https://seattleymca.org/careers",
      },
      {
        company: "Boys & Girls Clubs",
        title: "Site Coordinator",
        location: "King County, WA",
        pay: "$19–$22/hr",
        desc: "Lead youth programs in King County clubs. Excellent for education, social work, or counseling majors.",
        tag: "Youth Work",
        link: "https://positiveplace.org/careers",
      },
      {
        company: "Tutored by Teachers",
        title: "Online Tutor (HS / Math / Reading)",
        location: "Remote · WA",
        pay: "$20–$28/hr",
        desc: "Online tutoring for K–12 students. Flexible schedule perfect for college students. Training and curriculum provided.",
        tag: "Remote",
        link: "https://tutoredbyteachers.com/jobs",
      },
      {
        company: "Seattle Parks & Recreation",
        title: "Youth Recreation Leader",
        location: "Seattle, WA",
        pay: "$20–$24/hr",
        desc: "Run sports, arts, and afterschool programs at community centers across Seattle. Priority hiring for local youth.",
        tag: "Civic",
        link: "https://seattle.gov/parks/about-us/jobs",
      },
    ],
  },
  {
    slug: "tech-support",
    name: "Tech Support & Entry Tech",
    short: "Helpdesk, retail tech, and on-ramp roles",
    blurb:
      "First-step roles in tech that don't require a CS degree — solid wages, real experience with technology, and clear ladders into engineering or product.",
    icon: Laptop,
    jobs: [
      {
        company: "Microsoft Store / Experience Center",
        title: "Tech Advisor",
        location: "Bellevue, WA",
        pay: "$22–$28/hr + benefits",
        desc: "Help customers with Microsoft products. Full benefits, education stipends, and pathways into corporate Microsoft roles.",
        tag: "Education Stipend",
        link: "https://careers.microsoft.com",
      },
      {
        company: "T-Mobile",
        title: "Tech Support Specialist",
        location: "Bellevue, WA",
        pay: "$19–$24/hr + commission",
        desc: "In-store and remote tech support roles. Tuition reimbursement and clear paths into engineering and IT teams.",
        tag: "Tuition Help",
        link: "https://t-mobile.com/careers",
      },
      {
        company: "Best Buy / Geek Squad",
        title: "Geek Squad Agent",
        location: "Multiple Locations · PNW",
        pay: "$18–$22/hr",
        desc: "Hardware repair and tech support role. Solid hands-on experience with computers, networks, and consumer tech.",
        tag: "Hands-on",
        link: "https://jobs.bestbuy.com",
      },
      {
        company: "Apple Store",
        title: "Specialist / Technical Specialist",
        location: "Seattle / Bellevue, WA",
        pay: "$22–$30/hr + benefits",
        desc: "Customer-facing tech role with one of the strongest entry-level training programs in retail tech.",
        tag: "Training",
        link: "https://apple.com/careers",
      },
      {
        company: "Amazon Customer Service",
        title: "Virtual Customer Service Associate",
        location: "Remote · WA",
        pay: "$18–$22/hr + benefits",
        desc: "Remote work-from-home role with full benefits, paid training, and Career Choice tuition program.",
        tag: "Remote",
        link: "https://amazon.jobs/work-from-home",
      },
    ],
  },
];

export function getJobCategoryBySlug(slug: string): JobCategory | undefined {
  return JOB_CATEGORIES.find((c) => c.slug === slug);
}
