import type { Metadata } from "next";
import CTAForm from "@/components/ui/CTAForm";
import FAQ, { type FAQItem } from "@/components/ui/FAQ";
import { ADMIZZ_STATS } from "@/lib/admizz-stats";

const url = "https://admizzeducation.com/study-abroad/free-counseling-in-kathmandu";
const title = "Free Study Abroad Counseling in Kathmandu | Admizz Education";
const description =
  "Book a free counseling session in Kathmandu. Plan your bachelor's or master's in the USA, UK, Canada, Australia, New Zealand or India with Admizz Education.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Admizz Education", type: "website" },
};

const trust = [
  "Free first consultation",
  "ICEF accredited",
  `${ADMIZZ_STATS.studentsPlaced} students placed`,
];

const destinations = [
  { name: "USA", note: "Wide choice of universities and courses" },
  { name: "UK", note: "One-year master's degrees" },
  { name: "Canada", note: "Colleges and universities" },
  { name: "Australia", note: "Strong support for international students" },
  { name: "New Zealand", note: "Quality education, welcoming campuses" },
  { name: "India", note: "Affordable degrees close to home" },
];

const gets = [
  "A shortlist of universities and courses that match your goals and budget",
  "Honest advice on intakes, entry requirements and English tests",
  "Scholarship options to look into",
  "A clear plan for what to prepare and when",
];

const steps = [
  { h: "Tell us your goals", p: "Share your course interest, budget and preferred country." },
  { h: "Meet a counselor", p: "Talk through your options in a free session. No obligation." },
  { h: "Get your plan", p: "Leave with a shortlist and a timeline you can follow." },
];

const faqs: FAQItem[] = [
  {
    question: "Is the first counseling session really free?",
    answer: "Yes. Your first consultation with an Admizz counselor is free, with no obligation to continue.",
  },
  {
    question: "Which countries can you advise on?",
    answer: "We advise on the USA, UK, Canada, Australia, New Zealand and India, for bachelor's and master's study.",
  },
  {
    question: "Do I need to know my course and country already?",
    answer: "No. Many students come with only a rough idea. Your counselor helps you compare options and narrow them down.",
  },
  {
    question: "Can you guarantee admission or a scholarship?",
    answer: "No. Admission and scholarship decisions are made by universities. We help you choose well and prepare a strong application.",
  },
  {
    question: "How do I book?",
    answer: "Fill in the form on this page. A counselor will contact you to arrange a time.",
  },
];

export default function Page() {
  return (
    <main>
      <section className="bg-gradient-to-r from-blue-royal to-blue-dark text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid gap-10 tablet:grid-cols-2 items-center">
          <div>
            <p className="text-[15px] font-semibold text-yellow mb-3">Admizz Education, Kathmandu</p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              Free Study Abroad Counseling in Kathmandu
            </h1>
            <p className="text-[15px] md:text-lg mb-6 text-white/90">
              Plan your bachelor&apos;s or master&apos;s abroad with an expert counselor. Your first consultation is free.
            </p>
            <ul className="flex flex-wrap gap-2 mb-6">
              {trust.map((t) => (
                <li key={t} className="rounded-full bg-white/15 px-4 py-1.5 text-[15px] font-medium">
                  ✓ {t}
                </li>
              ))}
            </ul>
            <p className="text-[15px] text-white/80">
              Fill in the form and a counselor will contact you to arrange a time.
            </p>
          </div>
          <CTAForm
            title="Book a Free Consultation"
            colorScheme="light"
            formSource="ad-landing-kathmandu"
          />
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-2">Where would you like to study?</h2>
          <p className="text-[15px] text-gray-dark mb-8">We advise on six popular destinations.</p>
          <div className="grid gap-4 grid-cols-2 tablet:grid-cols-3">
            {destinations.map((d) => (
              <div key={d.name} className="rounded-[10px] border border-border-light p-5">
                <h3 className="font-semibold text-navy text-lg mb-1">{d.name}</h3>
                <p className="text-[15px] text-gray-dark">{d.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-off-white">
        <div className="max-w-7xl mx-auto grid gap-10 tablet:grid-cols-2">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-6">What you get in your free session</h2>
            <ul className="space-y-3">
              {gets.map((g) => (
                <li key={g} className="flex gap-3 text-[15px]">
                  <span className="text-golden font-bold">✓</span>
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-6">How it works</h2>
            <ol className="space-y-4">
              {steps.map((s, i) => (
                <li key={s.h} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-white font-bold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy">{s.h}</h3>
                    <p className="text-[15px] text-gray-dark">{s.p}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <FAQ items={faqs} title="Frequently asked questions" />
    
{/* SEOAI:BREADCRUMBSCHEMA:START */}<div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "<script type=\"application/ld+json\">{\"@type\":\"BreadcrumbList\",\"@context\":\"https://schema.org\",\"itemListElement\":[{\"item\":\"https://admizzeducation.com/\",\"name\":\"Home\",\"@type\":\"ListItem\",\"position\":1},{\"item\":\"https://admizzeducation.com/study-abroad/free-counseling-in-kathmandu\",\"name\":\"Free Study Abroad Counseling in Kathmandu\",\"@type\":\"ListItem\",\"position\":2}]}</script>" }} />{/* SEOAI:BREADCRUMBSCHEMA:END */}
</main>
  );
}
