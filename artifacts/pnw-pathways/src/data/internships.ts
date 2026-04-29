import {
  Laptop,
  Stethoscope,
  Briefcase,
  Plane,
  Landmark,
  Palette,
  Hammer,
  type LucideIcon,
} from "lucide-react";

export interface Internship {
  org: string;
  title: string;
  meta: string;
  desc: string;
  link: string;
  tag?: string;
}

export interface InternshipCategory {
  slug: string;
  name: string;
  short: string;
  blurb: string;
  icon: LucideIcon;
  internships: Internship[];
}

export const INTERNSHIP_CATEGORIES: InternshipCategory[] = [
  {
    slug: "tech-software",
    name: "Tech & Software",
    short: "Software, data, IT, and cloud roles",
    blurb:
      "The Pacific Northwest is one of the largest tech hubs in the country. These programs are specifically designed to bring underrepresented students into engineering, product, and data roles.",
    icon: Laptop,
    internships: [
      {
        org: "Microsoft",
        title: "LEAP Internship Program",
        meta: "Redmond, WA · Paid · 12 weeks",
        desc: "Designed for career-changers and underrepresented candidates entering software engineering roles. Includes mentorship, training, and a clear path to full-time hire.",
        link: "https://microsoft.com/en-us/leap",
        tag: "URM",
      },
      {
        org: "Amazon",
        title: "Amazon Future Engineer",
        meta: "Seattle, WA · Paid · Summer",
        desc: "Paid internships and scholarships for high school and college students from underserved communities pursuing computer science and software engineering.",
        link: "https://amazonfutureengineer.com",
        tag: "First Gen Friendly",
      },
      {
        org: "Google",
        title: "BOLD & STEP Internships",
        meta: "Kirkland / Seattle, WA · Paid · Summer",
        desc: "Google's BOLD (business) and STEP (engineering) programs target first- and second-year college students from historically underrepresented backgrounds.",
        link: "https://buildyourfuture.withgoogle.com",
        tag: "Underclass",
      },
      {
        org: "T-Mobile",
        title: "Tech Internship Program",
        meta: "Bellevue, WA · Paid · Summer",
        desc: "Paid internships in software engineering, cybersecurity, and data analytics. Strong focus on diverse hiring across the PNW campus.",
        link: "https://t-mobile.com/careers/university",
        tag: "PNW HQ",
      },
      {
        org: "Salesforce",
        title: "Futureforce University Recruiting",
        meta: "Seattle, WA · Paid · Summer",
        desc: "Engineering, design, and product internships with active employee resource groups for Black, Latino, and women technologists.",
        link: "https://salesforce.com/company/futureforce",
        tag: "ERG Support",
      },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare & Medicine",
    short: "Hospitals, research, and clinical pathways",
    blurb:
      "Hands-on experience inside the systems that run PNW healthcare. These programs help underrepresented students explore nursing, clinical research, and hospital operations early.",
    icon: Stethoscope,
    internships: [
      {
        org: "UW Medicine",
        title: "Summer Research Program",
        meta: "Seattle, WA · Paid · 8–10 weeks",
        desc: "Paid summer research positions for undergraduates from underrepresented backgrounds in biomedical sciences, mentored by UW faculty.",
        link: "https://uwmedicine.org",
        tag: "Research",
      },
      {
        org: "Fred Hutchinson Cancer Center",
        title: "Summer Undergraduate Research",
        meta: "Seattle, WA · Paid · 9 weeks",
        desc: "Lab-based cancer research internship for college students considering biomedical careers. Travel and housing stipends included.",
        link: "https://fredhutch.org/training",
        tag: "Stipend + Housing",
      },
      {
        org: "Seattle Children's",
        title: "Pediatric Pathways Internship",
        meta: "Seattle, WA · Paid · Summer",
        desc: "Exposes high school and college students to pediatric medicine, nursing, and hospital operations through shadowing and project work.",
        link: "https://seattlechildrens.org",
        tag: "High School Welcome",
      },
      {
        org: "Providence Health",
        title: "Caregiver Pipeline Internship",
        meta: "Renton, WA · Paid · Year-round",
        desc: "Entry-level clinical and administrative internships across Providence's PNW network with a path to full caregiver roles.",
        link: "https://providence.jobs",
        tag: "PNW",
      },
      {
        org: "Kaiser Permanente",
        title: "Health Careers Internship",
        meta: "Renton, WA · Paid · Summer",
        desc: "For high school juniors and seniors from communities underrepresented in healthcare. Includes mentorship from Kaiser clinicians.",
        link: "https://kp.org/careers",
        tag: "High School",
      },
    ],
  },
  {
    slug: "business-finance",
    name: "Business & Finance",
    short: "Marketing, finance, ops, and consulting",
    blurb:
      "Internships at the largest PNW employers — from retail giants to investment firms — designed to put underrepresented students on a clear path into business careers.",
    icon: Briefcase,
    internships: [
      {
        org: "Costco Wholesale",
        title: "Corporate Summer Internship",
        meta: "Issaquah, WA · Paid · 10 weeks",
        desc: "Internships across merchandising, finance, marketing, and supply chain at Costco's global headquarters. Strong full-time conversion rate.",
        link: "https://costco.com/jobs.html",
        tag: "PNW HQ",
      },
      {
        org: "Nordstrom",
        title: "Retail Management Internship",
        meta: "Seattle, WA · Paid · Summer",
        desc: "10-week paid internship in store leadership, buying, and corporate operations. Open to rising college juniors and seniors.",
        link: "https://careers.nordstrom.com",
        tag: "Leadership",
      },
      {
        org: "Russell Investments",
        title: "Summer Analyst Program",
        meta: "Seattle, WA · Paid · 10 weeks",
        desc: "Investment management internship focused on bringing diverse talent into finance and asset management.",
        link: "https://russellinvestments.com/us/about-us/careers",
        tag: "Finance",
      },
      {
        org: "Expedia Group",
        title: "Commercial & Finance Internship",
        meta: "Seattle, WA · Paid · Summer",
        desc: "Internships across marketing, finance, partner management, and analytics — with active diversity recruiting from PNW universities.",
        link: "https://lifeatexpediagroup.com",
        tag: "PNW",
      },
      {
        org: "Starbucks",
        title: "Corporate Internship Program",
        meta: "Seattle, WA · Paid · 10 weeks",
        desc: "Paid internships in marketing, store development, finance, and HR at Starbucks Support Center. Includes housing stipend.",
        link: "https://starbucks.com/careers",
        tag: "Stipend",
      },
    ],
  },
  {
    slug: "engineering-aerospace",
    name: "Engineering & Aerospace",
    short: "Mechanical, civil, aerospace, and manufacturing",
    blurb:
      "Boeing, Blue Origin, and a deep manufacturing economy make the PNW a powerhouse for engineering students. These programs prioritize underrepresented and first-generation candidates.",
    icon: Plane,
    internships: [
      {
        org: "Boeing",
        title: "Intern & Co-op Program",
        meta: "Renton / Everett, WA · Paid · Year-round",
        desc: "Engineering, manufacturing, and business internships at one of the PNW's largest employers. Strong support for first-gen and URM candidates.",
        link: "https://jobs.boeing.com/category/internships-jobs",
        tag: "Year-round",
      },
      {
        org: "Blue Origin",
        title: "Engineering Internship",
        meta: "Kent, WA · Paid · Summer",
        desc: "Paid internships in propulsion, avionics, structures, and operations at Blue Origin's Kent campus. Open to undergrads and grads.",
        link: "https://blueorigin.com/careers",
        tag: "Aerospace",
      },
      {
        org: "PACCAR",
        title: "Manufacturing & Engineering Internship",
        meta: "Bellevue, WA · Paid · Summer",
        desc: "Internships across engineering, IT, and supply chain at the truck manufacturer (Kenworth, Peterbilt). Rotation program available.",
        link: "https://paccar.com/careers",
        tag: "Rotation",
      },
      {
        org: "Sound Transit",
        title: "Engineering & Planning Internship",
        meta: "Seattle, WA · Paid · Summer",
        desc: "For students pursuing civil engineering, urban planning, or transportation. Real project work on regional transit expansion.",
        link: "https://soundtransit.org/careers",
        tag: "Civic Impact",
      },
      {
        org: "Puget Sound Energy",
        title: "Engineering Internship",
        meta: "Bellevue, WA · Paid · Summer",
        desc: "Internships in electrical, mechanical, and environmental engineering supporting energy infrastructure across western Washington.",
        link: "https://pse.com/careers",
        tag: "Energy",
      },
    ],
  },
  {
    slug: "government-civic",
    name: "Government & Civic",
    short: "City, county, state, and nonprofit roles",
    blurb:
      "Paid public-sector internships that give young people real influence in their communities — across policy, public health, and city operations.",
    icon: Landmark,
    internships: [
      {
        org: "City of Seattle",
        title: "Summer Youth Employment",
        meta: "Seattle, WA · Paid · Ages 16–24",
        desc: "Paid work experience across city departments for young people in Seattle, with priority for youth from low-income families and BIPOC communities.",
        link: "https://seattle.gov/human-services/services-and-programs/youth-employment",
        tag: "Ages 16–24",
      },
      {
        org: "King County",
        title: "King County Internship Program",
        meta: "Seattle, WA · Paid · Summer",
        desc: "Paid internships across over 30 county departments — public health, environment, transit, and more. Strong equity-focused recruiting.",
        link: "https://kingcounty.gov/jobs",
        tag: "Equity Focus",
      },
      {
        org: "WA State Legislature",
        title: "Legislative Internship",
        meta: "Olympia, WA · Stipend · Jan–Mar",
        desc: "Full-time internship working with state legislators during session. Open to college juniors, seniors, and recent graduates.",
        link: "https://leg.wa.gov/internships",
        tag: "Stipend",
      },
      {
        org: "Public Health Seattle & King County",
        title: "Health Equity Internship",
        meta: "Seattle, WA · Paid · Summer",
        desc: "For students interested in public health, epidemiology, or community health. Project-based work addressing local health disparities.",
        link: "https://kingcounty.gov/depts/health.aspx",
        tag: "Public Health",
      },
      {
        org: "Port of Seattle",
        title: "Port Internship Program",
        meta: "SeaTac, WA · Paid · Summer",
        desc: "Internships in aviation, maritime, finance, environmental, and engineering supporting Sea-Tac Airport and Seattle's seaport.",
        link: "https://portseattle.org/careers",
        tag: "PNW",
      },
    ],
  },
  {
    slug: "creative-media",
    name: "Creative & Media",
    short: "Design, marketing, content, and the outdoors",
    blurb:
      "Internships at PNW brands and cultural institutions known for craft, story, and sense of place — perfect for designers, writers, and visual storytellers.",
    icon: Palette,
    internships: [
      {
        org: "REI Co-op",
        title: "Brand & Marketing Internship",
        meta: "Seattle, WA · Paid · Summer",
        desc: "Internships in marketing, brand, content, and merchandising at REI's Seattle headquarters. Stipend, housing assistance, and a free membership included.",
        link: "https://rei.com/jobs",
        tag: "PNW Brand",
      },
      {
        org: "Filson",
        title: "Heritage Brand Internship",
        meta: "Seattle, WA · Paid · Summer",
        desc: "Apparel and lifestyle brand internships across design, merchandising, and marketing at Filson's flagship Seattle headquarters.",
        link: "https://filson.com/careers",
        tag: "Apparel",
      },
      {
        org: "Pacific Science Center",
        title: "Discovery Corps Internship",
        meta: "Seattle, WA · Paid · Year-round",
        desc: "For high school students from underserved communities — paid roles facilitating science exhibits and youth programs.",
        link: "https://pacificsciencecenter.org",
        tag: "High School",
      },
      {
        org: "KEXP",
        title: "Editorial & Production Internship",
        meta: "Seattle, WA · Stipend · Quarterly",
        desc: "Music journalism, audio production, and event programming internships at the iconic Seattle music station.",
        link: "https://kexp.org/about/careers",
        tag: "Media",
      },
      {
        org: "Seattle Art Museum",
        title: "Emerging Arts Leader Internship",
        meta: "Seattle, WA · Paid · Summer",
        desc: "Paid summer internship for college students from communities historically underrepresented in art museums, with full mentorship from SAM staff.",
        link: "https://seattleartmuseum.org/about-sam/careers",
        tag: "URM",
      },
    ],
  },
  {
    slug: "trades-construction",
    name: "Trades & Construction",
    short: "Apprenticeships in building, electrical, and heavy industry",
    blurb:
      "Pre-apprenticeships and paid internships in the trades — short, well-paid, and a direct line to union careers earning six figures by their late twenties.",
    icon: Hammer,
    internships: [
      {
        org: "ANEW",
        title: "Trades Rotation Program",
        meta: "Renton, WA · Stipend · 12 weeks",
        desc: "Pre-apprenticeship that exposes women, BIPOC, and low-income youth to electrical, plumbing, ironworking, and carpentry careers.",
        link: "https://anewaop.org",
        tag: "Pre-apprentice",
      },
      {
        org: "Sound Transit",
        title: "Construction Management Internship",
        meta: "Seattle, WA · Paid · Summer",
        desc: "Field internships supporting light rail and infrastructure construction projects across the region.",
        link: "https://soundtransit.org/careers",
        tag: "Civic",
      },
      {
        org: "Skanska USA",
        title: "Field Engineering Internship",
        meta: "Seattle, WA · Paid · Summer",
        desc: "Internships at one of the country's largest construction firms. Active mentorship for first-gen and URM students.",
        link: "https://usa.skanska.com/careers",
        tag: "Construction",
      },
      {
        org: "Apprenticeship & Nontraditional Employment for Women",
        title: "Trades Career Bootcamp",
        meta: "Renton, WA · Free · 12 weeks",
        desc: "Free trades pre-apprenticeship for women and gender-nonconforming people preparing for union careers in the building trades.",
        link: "https://anewaop.org",
        tag: "Women",
      },
      {
        org: "ABC Pacific NW",
        title: "Construction Internship",
        meta: "Bellevue, WA · Paid · Summer",
        desc: "Paid internships across PNW general contractors covering carpentry, electrical, HVAC, and project management.",
        link: "https://abcpnwc.org",
        tag: "PNW",
      },
    ],
  },
];

export function getInternshipCategoryBySlug(
  slug: string,
): InternshipCategory | undefined {
  return INTERNSHIP_CATEGORIES.find((c) => c.slug === slug);
}
