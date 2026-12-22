import type { Metadata } from "next";
import NepalVariantTemplate from "@/components/ui/NepalVariantTemplate";
import type { NepalVariantData } from "@/components/ui/NepalVariantTemplate";
import { getPostsByCategory } from "@/lib/blog-content";
import type { BlogPost } from "@/types";

export const metadata: Metadata = {
  title: "Study in New Zealand from Nepal - Admizz Education",
  description:
    "Study in New Zealand from Nepal: costs, student visa, intakes, scholarships and partner universities for Nepali students. Admission support from Admizz.",
  alternates: {
    canonical: "https://admizzeducation.com/study-in-newzealand-from-nepal",
  },
  openGraph: {
    title: "Study in New Zealand from Nepal - Admizz Education",
    description:
      "Study in New Zealand from Nepal: costs, student visa, intakes, scholarships and partner universities for Nepali students. Admission support from Admizz.",
    url: "https://admizzeducation.com/study-in-newzealand-from-nepal",
    siteName: "Admizz Education",
    images: [
      {
        url: "/images/og/countries/study-in-newzealand.jpg",
        width: 1200,
        height: 630,
        alt: "Study in New Zealand from Nepal - Admizz Education",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Study in New Zealand from Nepal - Admizz Education",
    description:
      "Study in New Zealand from Nepal: costs, student visa, intakes, scholarships and partner universities for Nepali students. Admission support from Admizz.",
    images: ["/images/og/countries/study-in-newzealand.jpg"],
  },
};

const pageData: NepalVariantData = {
  countryName: "New Zealand",
  countryCategorySlug: "new-zealand",
  heroHeading: "Study in New Zealand from Nepal",
  heroSubheading: "Course choice, applications and your Fee Paying Student Visa, handled with a counselor at our offices in Kathmandu, Birgunj and Janakpur.",
  heroImage: "/images/hero/newzealand-hero.webp",
  quickFacts: [
    { label: "Intakes", value: "Feb · Jul" },
    { label: "Bachelor's tuition", value: "NZ$35,000 \u2013 55,000 / yr" },
    { label: "Work in term", value: "25 hrs / week" },
    { label: "Post-study work", value: "Up to 3 years" },
    { label: "English", value: "IELTS 6.0+" },
  ],
  introTitle: "Study in New Zealand from Nepal",
  introContent:
    "New Zealand has eight state universities plus polytechnics and private institutes. Students can work part-time during study, and eligible graduates can stay to work afterwards.",
  whyStudyTitle: "Study, work part-time, then stay on to work",
  whyStudyIntro: "Why students from Nepal choose New Zealand.",
  highlightStats: [
    {
      value: "3",
      unit: "years",
      label: "Post Study Work Visa",
      note: "after a master's or doctorate studied in New Zealand. Bachelor's graduates get a visa matching their study length, up to 3 years.",
    },
    { value: "25", unit: "hours a week", label: "work during study" },
    { value: "NZ$20,000", unit: "a year", label: "living funds to show" },
  ],
  benefits: [
    {
      title: "Work while you study",
      description: "Study in New Zealand from Nepal: costs, student visa, intakes, scholarships and partner universities for Nepali students. Admission support from Admizz.",
    },
    {
      title: "Stay on to work",
      description: "Study in New Zealand from Nepal: costs, student visa, intakes, scholarships and partner universities for Nepali students. Admission support from Admizz.",
    },
    {
      title: "Lower PhD fees",
      description: "Study in New Zealand from Nepal: costs, student visa, intakes, scholarships and partner universities for Nepali students. Admission support from Admizz.",
    },
    {
      title: "Quality-checked qualifications",
      description: "Study in New Zealand from Nepal: costs, student visa, intakes, scholarships and partner universities for Nepali students. Admission support from Admizz.",
    },
  ],
  visaTitle: "Your Student visa, step by step",
  visaIntro: "You apply online for a Fee Paying Student Visa. Immigration New Zealand lists average waits of about 2.5 weeks for universities and 4.5 weeks for polytechnics, but advises students from Nepal to apply at least 3 months before travel.",
  visaRequirements: [
    { category: "Choose a course", details: "Pick a course at an approved education provider. We shortlist with you." },
    { category: "Offer of place", details: "Get your offer letter showing the course, length and fees." },
    { category: "Chest X-ray in Nepal", details: "With an INZ panel physician. Needed for stays over 6 months." },
    { category: "Police certificate", details: "From Nepal Police, if you are 17+ and will stay 24 months or more." },
    { category: "Apply online & pay fee", details: "Online only (fee from NZ$850), with proof of funds and insurance. Apply at least 3 months before travel." },
    { category: "Decision & eVisa", details: "Your visa is sent by email. Then we brief you before you fly." },
  ],
  visaDocuments: [
    "Valid passport",
    "Offer of place",
    "Proof of tuition fees paid",
    "Funds: NZ$20,000 per year",
    "Chest X-ray certificate",
    "Police certificate (if needed)",
    "Medical & travel insurance",
  ],
  intakesTitle: "When you can start",
  intakesIntro: "February has the widest choice of courses. Apply early.",
  intakes: [
    { intake: "February intake", months: "Apply August – November", details: "Main intake (Semester 1). Most courses." },
    { intake: "July intake", months: "Apply February – April", details: "Semester 2. Many courses, fewer than February." },
    { intake: "Other start dates", months: "Check with each provider", details: "Some polytechnics and institutes start courses year-round." },
  ],
  costTitle: "What a year in New Zealand costs",
  costIntro: "Typical tuition, plus the living-cost amount Immigration New Zealand asks you to show for your visa.",
  costTables: [
    {
      title: "Tuition per year",
      rows: [
        { category: "Bachelor's", cost: "NZ$35k \u2013 NZ$55k" },
        { category: "Master's", cost: "Varies by university and course" },
        { category: "PhD", cost: "NZ$6.5k – NZ$7.5k" },
      ],
    },
    {
      title: "Living & visa costs",
      rows: [
        { category: "Living funds (to show)", cost: "NZ$20,000 / yr" },
        { category: "Student visa fee", cost: "From NZ$850" },
        { category: "Post Study Work Visa fee", cost: "From NZ$1,670" },
      ],
    },
  ],
  costNote:
    "Tuition: bachelor's range from Study with New Zealand (updated March 2025), master's varies by university; living costs for a budget are about NZ$20,000\u201327,000 a year (Auckland and Wellington universities); medicine and veterinary science cost more. Living funds and visa fees: Immigration New Zealand, checked October 2026.",
  scholarshipsTitle: "Funding you can apply for",
  scholarshipsIntro: "We check which of these you qualify for in your first consultation.",
  scholarships: [
    { name: "Manaaki New Zealand Scholarships", provider: "NZ Government (MFAT)", details: "Fully funded postgraduate study for eligible Nepali citizens." },
    { name: "International Student Excellence Scholarship", provider: "University of Auckland", details: "Up to NZ$10,000 off first-year tuition, based on merit." },
    { name: "PhD at domestic fees", provider: "NZ Government", details: "International PhD students in New Zealand pay local fee rates." },
    { name: "University awards", provider: "Universities", details: "Merit scholarships towards tuition at most universities." },
  ],
  universities: [
    { name: "University of Auckland", logo: "/images/universities/newzealand/university-of-auckland.webp" },
    { name: "University of Otago", logo: "/images/universities/newzealand/university-of-otago.webp" },
    { name: "Victoria University of Wellington", logo: "/images/universities/newzealand/victoria-university-of-wellington.webp" },
    { name: "University of Canterbury", logo: "/images/universities/newzealand/university-of-canterbury.webp" },
    { name: "Massey University", logo: "/images/universities/newzealand/massey-university.webp" },
    { name: "Lincoln University", logo: "/images/universities/newzealand/lincoln-university.webp" },
    { name: "Auckland University of Technology", logo: "/images/universities/newzealand/auckland-university-of-technology.webp" },
    { name: "Unitec Institute of Technology", logo: "/images/universities/newzealand/unitec-institute-of-technology.webp" },
    { name: "Eastern Institute of Technology", logo: "/images/universities/newzealand/eastern-institute-of-technology.webp" },
  ],

  faqItems: [
    {
      question: "Can I apply to study in New Zealand after +2 from Nepal?",
      answer:
        "Yes. After Grade 12 you can apply for a diploma or a bachelor's degree. Entry grades and English scores depend on the course.",
    },
    {
      question: "Is IELTS required to study in New Zealand?",
      answer:
        "Most providers ask for IELTS (usually 6.0 for bachelor's and 6.5 for postgraduate) or an accepted equivalent such as PTE or TOEFL.",
    },
    {
      question: "How much money do I need to show for the visa?",
      answer:
        "NZ$20,000 for each year of study for living costs, plus proof your tuition is paid. For courses under a year it is NZ$1,667 a month.",
    },
    {
      question: "Can I work while studying in New Zealand?",
      answer:
        "Yes. Eligible students can work up to 25 hours a week during study and full-time in scheduled holidays. Immigration New Zealand says that from November 3, 2025, students on a 20-hour visa must apply for a variation of conditions to raise it to 25 hours, with a fee listed as NZD 325.",
    },
    {
      question: "How long is the Post Study Work Visa?",
      answer:
        "Up to 3 years, depending on your qualification and how long you studied in New Zealand. Master's and doctoral graduates can get 3 years.",
    },
    {
      question: "Do I need a medical or police certificate?",
      answer:
        "A chest X-ray from an INZ panel physician if you will stay over 6 months. A police certificate if you are 17+ and will stay 24 months or more.",
    },
    {
      question: "When should I start applying?",
      answer:
        "6 to 9 months before you want to start. Main intakes are February and July.",
    },
    {
      question: "What is the New Zealand Short-term Graduate Work Visa?",
      answer:
        "It is a new visa of up to six months with open work rights for graduates who do not qualify for a Post Study Work Visa. Immigration New Zealand's instructions say you need a level 5 to 7 qualification studied full-time for at least 24 weeks in New Zealand (not English-language, foundation or bridging study), NZ$5,000 in funds, and you must apply no later than 3 months after your student visa ends. You cannot have held a Short-term Graduate Work Visa or a Post Study Work Visa before. The launch was postponed from November 16 to November 23, 2026, so check the Immigration New Zealand page before you apply.",
    },
    {
      question: "Can a Graduate Diploma lead to a Post Study Work Visa?",
      answer:
        "From the same launch date, Immigration New Zealand's instructions allow a level 7 Graduate Diploma studied full-time in New Zealand if you also hold a bachelor's degree, from New Zealand or overseas. The visa lasts for the time you studied in New Zealand, up to a maximum of one year.",
    },
  ],

  ctaTitle: "Plan your New Zealand move with us",
  ctaContent: "Free first consultation with our New Zealand team, in person or on a call.",
    extraSections: [
      /* SEOAI:EXPAND:START */
      { title: "Planning your February or July intake", intro: "New Zealand universities run two main intakes, February and July, so your start date sets the whole timeline. Immigration New Zealand advises students from Nepal to apply at least three months before travel, and the average wait sits around 2.5 weeks for universities and 4.5 weeks for polytechnics. Some steps take time on top of that. The chest X-ray with an INZ panel physician is needed for stays over six months, and a police certificate from Nepal Police applies if you are 17 or older and staying 24 months or more. Working back from your intake month, you want the offer of place and those documents sorted well ahead, not in the final weeks before you fly.", id: "planning-your-february-or-july-intake" },
      { title: "How our counselors in Kathmandu, Birgunj and Janakpur help", intro: "You handle course choice, applications and your Fee Paying Student Visa with a counselor in person, at our offices in Kathmandu, Birgunj and Janakpur. We shortlist courses at approved education providers with you, then work through the offer letter that confirms your course, its length and the fees. From there the visa steps run in order: the chest X-ray in Nepal, the police certificate if it applies, and the online application with proof of funds and insurance. The consultation is free, and you can book it to start mapping universities and costs against your own profile.", id: "how-our-counselors-in-kathmandu-birgunj-and-janakpur-help" },
      { title: "Work rights during study and after you graduate", intro: "New Zealand lets you work up to 25 hours a week during term, which helps with living costs while you study. After you finish, the Post Study Work Visa runs up to three years for graduates of a master's or doctorate completed in New Zealand. Bachelor's graduates get a visa matching the length of their study, again up to three years. That path, study, part-time work, then a few years of full-time work, is one of the main reasons Nepali students pick New Zealand, and it is worth factoring into your course choice from the start.", id: "work-rights-during-study-and-after-you-graduate" },
      /* SEOAI:EXPAND:END */
    ],
};

export default async function StudyInNewZealandFromNepalPage() {
  const blogPosts: BlogPost[] = getPostsByCategory("new-zealand");
  return <NepalVariantTemplate data={pageData} blogPosts={blogPosts} />;
}
