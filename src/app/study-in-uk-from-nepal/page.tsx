import type { Metadata } from "next";
import NepalVariantTemplate from "@/components/ui/NepalVariantTemplate";
import type { NepalVariantData } from "@/components/ui/NepalVariantTemplate";
import { getPostsByCategory } from "@/lib/blog-content";
import type { BlogPost } from "@/types";

export const metadata: Metadata = {
  title: "Study in UK from Nepal: Visa, Costs, Intakes and Documents (2026) | Admizz Education",
  description:
    "Study in the UK from Nepal: Student visa steps, funds, costs, intakes, IELTS and scholarships for Nepali students. Get free admission and visa support from Admizz.",
  alternates: {
    canonical: "https://admizzeducation.com/study-in-uk-from-nepal",
  },
  openGraph: {
    title: "Study in UK from Nepal: Visa, Costs, Intakes and Documents (2026) | Admizz Education",
    description:
      "Study in the UK from Nepal: Student visa steps, funds, costs, intakes, IELTS and scholarships for Nepali students. Get free admission and visa support from Admizz.",
    url: "https://admizzeducation.com/study-in-uk-from-nepal",
    siteName: "Admizz Education",
    images: [
      {
        url: "/images/og/countries/study-in-the-uk.jpg",
        width: 1200,
        height: 630,
        alt: "Study in UK from Nepal - Admizz Education",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Study in UK from Nepal: Visa, Costs, Intakes and Documents (2026) | Admizz Education",
    description:
      "Study in the UK from Nepal: Student visa steps, funds, costs, intakes, IELTS and scholarships for Nepali students. Get free admission and visa support from Admizz.",
    images: ["/images/og/countries/study-in-the-uk.jpg"],
  },
};

const pageData: NepalVariantData = {
  countryName: "the UK",
  countryCategorySlug: "uk",
  heroHeading: "Study in the UK from Nepal",
  heroSubheading: "Course choice, applications and your Student visa, handled with a counselor at our offices in Kathmandu, Birgunj and Janakpur.",
  heroImage: "/images/hero/uk-hero.webp",
  quickFacts: [
    { label: "Intakes", value: "Sep · Jan · May" },
    { label: "Tuition from", value: "£11,000 / yr" },
    { label: "Master's", value: "1 year" },
    { label: "Graduate visa", value: "18 months from 2027" },
    { label: "English", value: "B2 for degree level" },
  ],
  introTitle: "Study in the UK from Nepal",
  introContent:
    "To study in the UK from Nepal, you choose a course at a UKVI-licensed university, receive an offer and a CAS, show your funds held for 28 days, take a TB test and apply for a Student visa. UK degrees are recognized worldwide, most master's take one year, and graduates can stay to work on the Graduate visa.",
  whyStudyTitle: "A shorter degree that still opens doors",
  whyStudyIntro: "Why so many students from Nepal pick the UK.",
  highlightStats: [
    {
      value: "18",
      unit: "months",
      label: "Graduate visa",
      note: "to work in the UK after a bachelor's or master's, if you apply from 1 January 2027 (2 years if you apply by 31 December 2026). PhD graduates get 3 years. Eligibility conditions apply.",
    },
    { value: "12", unit: "months", label: "for most master's" },
    { value: "20", unit: "hours a week", label: "work during term, on eligible courses" },
  ],
  benefits: [
    {
      title: "1-year master's",
      description: "Most UK master's take one year, so you finish sooner and spend less on tuition and living costs.",
    },
    {
      title: "Quality-checked universities",
      description: "Choose from universities licensed by the UK Home Office to sponsor Student visas, and we help you shortlist.",
    },
    {
      title: "Work while you study",
      description: "Work up to 20 hours a week in term on a full-time degree-level course at an eligible university, and full-time in the holidays. Part-time courses may have no work permission.",
    },
    {
      title: "Degrees recognized worldwide",
      description: "UK degrees are recognized by employers and universities around the world.",
    },
  ],
  visaTitle: "Your Student visa, step by step",
  visaIntro: "Decisions usually arrive within about 3 weeks of your biometrics appointment, but this is not guaranteed.",
  visaRequirements: [
    { category: "Choose a course", details: "Pick a course at a UKVI-licensed university. We shortlist with you." },
    { category: "Offer, deposit & CAS", details: "Accept your offer, pay the deposit and receive your CAS number." },
    { category: "TB test at an approved clinic", details: "Home Office-approved clinics in Nepal are in Kathmandu and Jhapa. The certificate is valid for 6 months from your x-ray and goes with your application." },
    { category: "Apply online & pay fees", details: "Visa form, the £558 visa fee and the immigration health surcharge (£776 per year of your visa, for example £1,552 for a 2-year visa, so the total depends on your visa length)." },
    { category: "Biometrics in Kathmandu", details: "Photo and fingerprints at the visa application center." },
    { category: "Decision & eVisa", details: "Your visa is digital, in your UKVI account. Then we brief you before you fly." },
  ],
  visaDocuments: [
    "Valid passport",
    "CAS from your university",
    "Bank statements: funds held 28 days, ending within 31 days of applying",
    "TB test certificate",
    "Academic transcripts, if your university asks for them",
    "Proof of English (for example IELTS or PTE), if required",
    "ATAS certificate, if your course requires it (some master's subjects)",
    "Written consent from both parents or guardians, if you are under 18",
    "Financial sponsor consent, if you were sponsored for fees or living costs in the last 12 months",
  ],
  intakesTitle: "When you can start",
  intakesIntro: "September has the most courses and scholarships. Apply early.",
  intakes: [
    { intake: "September intake", months: "Apply November – May", details: "Main intake. Most courses and scholarships." },
    { intake: "January intake", months: "Apply July – October", details: "Good option if you miss September." },
    { intake: "May intake", months: "Check with each university", details: "Selected courses only." },
  ],
  costTitle: "What a year in the UK costs",
  costIntro: "Typical tuition, plus the living-cost amount UKVI asks you to show for your visa.",
  costTables: [
    {
      title: "Tuition per year",
      rows: [
        { category: "Undergraduate", cost: "£11k – £20k" },
        { category: "Postgraduate", cost: "£12k – £25k" },
        { category: "MBA", cost: "£20k – £35k+" },
      ],
    },
    {
      title: "Living & visa costs",
      rows: [
        { category: "London", cost: "£1,570 / mo" },
        { category: "Outside London", cost: "£1,203 / mo" },
        { category: "Health surcharge", cost: "£776 / yr" },
      ],
    },
  ],
  costNote: "Living costs: UKVI funds requirement for up to 9 months. Since November 30, 2026, this is £1,570 / mo in London and £1,203 / mo outside London. Source: GOV.UK, checked November 2026.",
  scholarshipsTitle: "Funding you can apply for",
  scholarshipsIntro: "We check which of these you qualify for in your first consultation.",
  scholarships: [
    { name: "Chevening", provider: "UK Government", details: "Fully funded master's for future leaders." },
    { name: "Commonwealth", provider: "UK Government", details: "Fully funded development-related postgraduate study." },
    { name: "GREAT Scholarships", provider: "British Council", details: "From £10,000 towards tuition, many subjects." },
    { name: "Saltire", provider: "Scottish Government", details: "£8,000 for science and technology in Scotland." },
    { name: "University awards", provider: "Universities", details: "£2,000 – £20,000, based on merit or need." },
  ],
  students: [
    { name: "Aashis Kuswar", image: "/events/assets/alumni/Aashis_Kuswar_2026_UK.jpeg", caption: "UK · 2026 intake",
      quote: "I was unsure which university suited me. My counsellor shortlisted options, reviewed my SOP and kept my documents in order. I got my offer from York St John and my visa without any last-minute stress." },
    { name: "Anshu Kumari Mahato", image: "/events/assets/alumni/AnshuKumariMahato_2025_UK.jpg", caption: "UK · 2025 intake",
      quote: "What I valued most was the clear communication. Every step, from the application to the visa, was explained in advance, so I always knew what to prepare next." },
    { name: "Bikash Sah Teli", image: "/events/assets/alumni/Bikash_Sah_Teli_2026_UK.jpeg", caption: "UK · 2026 intake",
      quote: "The team checked my documents carefully and prepared me well for the visa process. I'm now studying at BPP University, and the move felt organised from start to finish.", imagePosition: "center 25%" },
    { name: "Biky Sah Teli", image: "/events/assets/alumni/Biky_Sah_Teli_2026_UK.jpeg", caption: "UK · 2026 intake",
      quote: "My counsellor helped me choose a course that matched my goals and guided me through the application. The visa interview preparation was especially useful. I'm glad I started at Roehampton." },
  ],
  universities: [
    { name: "Buckinghamshire New University", logo: "/images/universities/uk/Buckinghamshire-New-University.webp" },
    { name: "BPP University", logo: "/images/universities/uk/BPP-University.webp" },
    { name: "Coventry University", logo: "/images/universities/uk/Coventry-University.webp" },
    { name: "Health Sciences University", logo: "/images/universities/uk/Health-Sciences-University.webp" },
    { name: "Ravensbourne University London", logo: "/images/universities/uk/Ravensbourne-University-London.webp" },
    { name: "University of Sunderland", logo: "/images/universities/uk/University-of-Sunderland.webp" },
    { name: "University of East London", logo: "/images/universities/uk/University-of-East-London.webp" },
    { name: "Ulster University", logo: "/images/universities/uk/Ulster-University.webp" },
    { name: "University of Greenwich", logo: "/images/universities/uk/University-of-Greenwich.webp" },
    { name: "The University of Law", logo: "/images/universities/uk/The-University-of-Law.webp" },
    { name: "University of Roehampton", logo: "/images/universities/uk/University-of-Roehampton.webp" },
    { name: "University of Worcester", logo: "/images/universities/uk/University-of-Worcester.webp" },
    { name: "University of West London", logo: "/images/universities/uk/University-of-West-London.webp" },
    { name: "University of the West of Scotland", logo: "/images/universities/uk/University-of-the-West-of-Scotland.webp" },
    { name: "York St John University", logo: "/images/universities/uk/York-St-John-University.webp" },
  ],

  faqItems: [
    {
      question: "How long does the UK student visa process take?",
      answer:
        "Usually about 3 weeks after your biometrics appointment in Kathmandu. Priority services can be faster.",
    },
    {
      question: "Can I work while studying in the UK?",
      answer:
        "Yes, on eligible full-time courses at approved universities: up to 20 hours a week in term on degree-level courses (10 hours below degree level), and full-time during holidays. Part-time courses, and some providers, may carry no work permission, so follow your visa conditions.",
    },
    {
      question: "Do I need IELTS for UK study?",
      answer:
        "Not always. UKVI requires English at CEFR B2 for degree-level courses and B1 below degree level. Many universities ask for IELTS, often 6.0 to 7.0 depending on the course, but some accept other tests, can assess your English themselves, or may waive the test if you studied in English medium. Check your offer.",
    },
    {
      question: "What is the post-study work visa duration?",
      answer:
        "The Graduate visa lasts 2 years if you apply on or before 31 December 2026, and 18 months if you apply from 1 January 2027. PhD and other doctoral graduates get 3 years. Eligibility conditions apply. The UK government has said it plans to extend the Graduate visa to 2 years for eligible universities, but no start date or list has been published yet, so check GOV.UK before you apply.",
    },
    {
      question: "Can I apply with a study gap?",
      answer:
        "Yes, many UK universities accept gaps of 5-10 years with proper justification through work experience or personal development.",
    },
    {
      question: "What are the living expenses in the UK?",
      answer:
        "UKVI requires you to show £1,570 per month in London or £1,203 per month outside London, for up to 9 months, to cover accommodation, food, and transport, since November 30, 2026. Hold the funds for 28 consecutive days, with the 28-day period ending within 31 days before you apply. The funds should cover any course fees still due on your CAS plus living costs.",
    },
    {
      question: "What documents do I need for a UK student visa from Nepal?",
      answer:
        "You need a valid passport, the CAS from your university, bank statements showing your funds held for 28 days and a TB test certificate. Where required, you also need academic transcripts and proof of English. Some applicants also need an ATAS certificate (if the course requires it), written parental consent (under 18) or financial sponsor consent (if sponsored in the last 12 months). Your document list can vary by course, so check GOV.UK before you apply.",
    },
    {
      question: "When should I apply for the September intake?",
      answer:
        "Apply between November and May for the September intake. The January intake is open from July to October, and some courses have a May intake. Applying early gives you more time for your funds, CAS and visa.",
    },
    {
      question: "How much is the UK student visa fee from Nepal?",
      answer:
        "GOV.UK lists £558 to apply for a Student visa from outside the UK, and the Home Office fees table effective October 8, 2026 shows it unchanged. You also pay the Immigration Health Surcharge, which is £776 per year for students. There is no charge if you apply from outside the UK for a course of 6 months or less, and a stay of more than 6 months but under a year counts as a full year.",
    },
    {
      question: "What is the UK student visa success rate for Nepali applicants?",
      answer:
        "Home Office data for the year ending June 2026 shows, for Nepali main applicants for sponsored study, 17,397 applications and 17,209 decisions: 16,300 visas issued, 691 refused and 218 withdrawn. That is about 95% issued among decisions, which is our own calculation from the official counts (95.9% if withdrawn cases are left out). The figures change each quarter, and the Home Office lists its next release for November 26, 2026.",
    },
    {
      question: "How do I apply for a UK student visa from Nepal, step by step?",
      answer:
        "First get an offer from a licensed student sponsor and a CAS. Then apply online within 6 months of receiving your CAS, and no earlier than 6 months before your course starts. Pay the visa fee and the healthcare surcharge, provide your passport and CAS plus proof of funds, and add a TB test result and an ATAS certificate if they apply to you. You then prove your identity with the UK Immigration: ID Check app or by giving fingerprints and a photo at a visa application centre, and GOV.UK says you are told which when you apply. A decision usually takes 3 weeks from outside the UK.",
    },
    {
      question: "Do Nepali students need a TB test for the UK?",
      answer:
        "Nepal is on GOV.UK's list of countries where a TB test is needed. You need the test if you are coming to the UK for 6 months or more and have lived 6 months or more in a listed country within the last 6 months. It is a chest x-ray at a Home Office approved clinic, and the certificate is valid for 6 months from the x-ray date.",
    },
  ],

  quickAnswer:
    "To study in the UK from Nepal, choose a course at a UKVI-licensed university, get an offer and a CAS, show your funds held for 28 days, take a TB test in Nepal and apply online for a Student visa. You usually get a decision within 3 weeks of your biometrics. After a bachelor's or master's you can apply for the Graduate visa, which lasts 2 years if you apply by 31 December 2026 and 18 months from 1 January 2027 (3 years for PhD graduates).",
  lastChecked: "November 2026",
  dateModified: "2026-11-06",
  sourcesTitle: "Official sources",
  sources: [
    { label: "GOV.UK: Student visa", url: "https://www.gov.uk/student-visa" },
    { label: "GOV.UK: Student visa, money you need", url: "https://www.gov.uk/student-visa/money" },
    { label: "GOV.UK: Student visa fees", url: "https://www.gov.uk/student-visa/how-much-it-costs" },
    { label: "GOV.UK: Graduate visa", url: "https://www.gov.uk/graduate-visa" },
  ],
  relatedLinks: [
    { label: "UK student visa from Nepal: requirements, process and costs", href: "/uk-student-visa-from-nepal", description: "the 8 steps from offer to visa" },
    { label: "Study in the UK", href: "/study-in-the-uk", description: "universities, admission and visa overview" },
    { label: "UK Graduate visa: 18 months from 2027", href: "/uk-graduate-visa-18-months-from-2027-nepali-students" },
    { label: "Cost of studying and living in the UK", href: "/cost-of-studying-and-living-in-the-uk" },
    { label: "IELTS requirement for studying in the UK from Nepal", href: "/ielts-requirement-for-studying-in-the-uk-from-nepal" },
    { label: "How to get your NOC from Nepal", href: "/how-to-get-your-noc-from-nepal-for-study-abroad" },
    { label: "Study abroad rule changes for Nepali students", href: "/study-abroad-rule-changes", description: "dated visa, funds and work-rule changes" },
  ],

  ctaTitle: "Plan your UK move with us",
  ctaContent: "Free first consultation with our UK team, in person or on a call.",
    extraSections: [
      /* SEOAI:EXPAND:START */
      { title: "Adding up your total cost", intro: "Tuition is the biggest line on the budget. Undergraduate courses run £11k to £20k a year, postgraduate £12k to £25k, and an MBA £20k and up. On top of that, UKVI asks you to show living costs for up to 9 months: £1,570 a month if you study in London, £1,203 a month outside it. Then add the Immigration Health Surcharge at £776 a year, which covers your NHS access while you're there. A one-year master's keeps the whole total lower, because you only pay a single year of tuition and living costs rather than two or three.", id: "adding-up-your-total-cost" },
      { title: "Working while you study, and after you graduate", intro: "On a full-time degree-level course at an eligible university you can work up to 20 hours a week in term time and full time during the holidays. Part-time courses may carry no work permission at all, so check the rules before you enrol. After you finish a bachelor's or master's you can move onto the Graduate visa to stay and work. Apply by 31 December 2026 and it lasts two years; apply from 1 January 2027 and it's 18 months. PhD graduates get three years either way, and eligibility conditions apply.", id: "working-while-you-study-and-after-you-graduate" },
      { title: "Planning your application with a counselor in Nepal", intro: "You can sit down with a counselor at our Kathmandu, Birgunj or Janakpur office to shortlist courses at UKVI-licensed universities and get your documents in order. That means your CAS, bank statements showing funds held for 28 days and ending within 31 days of applying, a TB test taken in Nepal, and proof of English at B2 for degree level. The first consultation is free and takes under a minute to book. Once your biometrics are done, a decision usually arrives within about three weeks, though that timing is never guaranteed.", id: "planning-your-application-with-a-counselor-in-nepal" },
      /* SEOAI:EXPAND:END */
    ],
};

export default async function StudyInUKFromNepalPage() {
  const blogPosts: BlogPost[] = getPostsByCategory("uk");
  return <NepalVariantTemplate data={pageData} blogPosts={blogPosts} />;
}
