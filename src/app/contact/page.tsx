import Image from "next/image";
import BreadcrumbSchema from "@/components/ui/BreadcrumbSchema";
import type { Metadata } from "next";
import GlobalPresence from "@/components/ui/GlobalPresence";
import FAQ from "@/components/ui/FAQ";

export const metadata: Metadata = {
  title: "Contact Admizz Education | Free Study Abroad Counseling",
  description:
    "Have questions about studying abroad? Talk to Admizz Education's expert counselors for free guidance on admissions, scholarships, and visas.",
  alternates: {
    canonical: "https://admizzeducation.com/contact",
  },
  openGraph: {
    title: "Contact Admizz Education | Free Study Abroad Counseling",
    description:
      "Have questions about studying abroad? Talk to Admizz Education's expert counselors for free guidance on admissions, scholarships, and visas.",
    url: "https://admizzeducation.com/contact",
    siteName: "Admizz Education",
    images: ["/images/contact/contact-us.webp"],
    type: "website",
  },
};


const contactFaqs = [
  {
    question: "How can I contact Admizz Education?",
    answer:
      "Fill in the contact form on this page, email hello@admizz.com, or visit an office. Admizz has offices in Kathmandu (Putalisadak) and Birgunj, plus partner offices in India, Bangladesh, the US and Zambia.",
  },
  {
    question: "Is counseling at Admizz Education free?",
    answer:
      "Yes. Counseling is free for students. Admizz earns from its university partners, not from students, so there are no fees or deposits to start a conversation about your study abroad plans.",
  },
  {
    question: "Can I visit an Admizz office instead of calling?",
    answer:
      "Yes. You can walk into the Kathmandu (Putalisadak) or Birgunj office during business hours without an appointment, and a counselor will go through your options with you.",
  },
  {
    question: "Which countries can Admizz help me study in?",
    answer:
      "Admizz Education supports students applying to more than 12 countries, including the UK, the US, Australia, Canada, New Zealand, South Korea, Germany, France, Finland, Denmark, Dubai and India.",
  },
];

export default function ContactPage() {
  return (
    <main style={{ fontFamily: "'Montserrat', var(--font-montserrat), sans-serif" }}>
      
<BreadcrumbSchema
        items={[
          { name: "Home", url: "https://admizzeducation.com/" },
          { name: "Contact Us", url: "https://admizzeducation.com/contact" },
        ]}
      />
      {/* ===== HERO ===== */}
      <section className="py-16 md:py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4 sm:px-6 lg:px-8">
          <div>
            <h1
              className="text-3xl md:text-[42px] font-bold leading-tight mb-4"
              style={{ color: "#0D1282" }}
            >
              Contact Us
            </h1>
            <p className="text-[15px] leading-relaxed" style={{ color: "#5a6275" }}>
              Start your journey with a helping hand from{" "}
              <span className="font-bold" style={{ color: "#0D1282" }}>Admizz Education!</span>
            </p>
          </div>
          <div>
            <Image
              src="/images/contact/contact-us.webp"
              alt="Contact Admizz Education"
              width={1024}
              height={746}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </section>

      {/* ===== GLOBAL PRESENCE ===== */}
      <GlobalPresence />

      
{/* SEOAI:EXPANDEDCONTENT:START */}<div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "<!-- SEOAI:FOCUS:general --><section style=\"padding:clamp(56px,calc(56px + 24 * (100vw - 390px) / 1050),80px) 0;\"><div style=\"max-width:960px;margin-left:auto;margin-right:auto;width:min(100%,calc(100vw - 32px));box-sizing:border-box\"><div style=\"max-width:760px;margin-left:auto;margin-right:auto;text-align:center\"><h2 class=\"text-[#0D1282]\" style=\"font-family:rubik, &quot;rubik Fallback&quot;, sans-serif;font-size:clamp(26px,calc(26px + 8 * (100vw - 390px) / 1050),34px);font-weight:700;line-height:1.5;color:rgb(13, 18, 130);margin:0;text-align:center\">Visiting us in person</h2><p class=\"text-gray-600\" style=\"font-family:Montserrat, montserrat, &quot;montserrat Fallback&quot;, sans-serif;font-size:clamp(14px,calc(14px + 2 * (100vw - 390px) / 1050),16px);font-weight:400;line-height:1.63;color:oklch(0.551 0.027 264.364);margin:0;margin-top:10px\">You don't need to book ahead. Walk into the Kathmandu office at Sita Ram Square (4th Floor), Putalisadak, opposite Nabil Bank, or the Birgunj office during business hours, and a counselor will go through your options with you. Prefer to call or write first? The Kathmandu number is +977-9802728444, and hello@admizz.com reaches the team at every office.</p></div><div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px;margin-top:40px\"><div style=\"border:1px solid rgba(255, 255, 255, 0.8);border-radius:20px;background:rgba(255, 255, 255, 0.55);box-shadow:rgba(13, 18, 130, 0.06) 0px 8px 32px 0px, rgba(255, 255, 255, 0.6) 0px 1px 0px 0px inset;padding:28px;box-sizing:border-box\"><span style=\"font-family:Montserrat, montserrat, &quot;montserrat Fallback&quot;, sans-serif;font-size:clamp(14px,calc(14px + 2 * (100vw - 390px) / 1050),16px);font-weight:400;line-height:1.63;color:oklch(0.551 0.027 264.364);margin:0;font-size:13px;line-height:1.4;display:inline-block;margin:0 0 10px;padding:4px 8px;border-radius:8px;font-weight:600;color:rgb(13, 18, 130);background:rgba(37, 211, 102, 0.08)\">01</span><h3 class=\"text-[#0D1282]\" style=\"font-family:Montserrat, montserrat, &quot;montserrat Fallback&quot;, sans-serif;font-size:16px;font-weight:400;line-height:1.5;color:rgb(41, 46, 62);margin:0\">Why counseling costs you nothing</h3><p class=\"text-gray-600\" style=\"font-family:Montserrat, montserrat, &quot;montserrat Fallback&quot;, sans-serif;font-size:clamp(14px,calc(14px + 2 * (100vw - 390px) / 1050),16px);font-weight:400;line-height:1.63;color:oklch(0.551 0.027 264.364);margin:0;margin-top:10px\">Counseling is free for students. Admizz Education earns from its university partners, not from students, so there are no fees or deposits to start a conversation about your plans. That holds from the first chat onwards, as counselors guide you from choosing the right country to getting your visa sorted, step by step.</p></div>\n<div style=\"border:1px solid rgba(255, 255, 255, 0.8);border-radius:20px;background:rgba(255, 255, 255, 0.55);box-shadow:rgba(13, 18, 130, 0.06) 0px 8px 32px 0px, rgba(255, 255, 255, 0.6) 0px 1px 0px 0px inset;padding:28px;box-sizing:border-box\"><span style=\"font-family:Montserrat, montserrat, &quot;montserrat Fallback&quot;, sans-serif;font-size:clamp(14px,calc(14px + 2 * (100vw - 390px) / 1050),16px);font-weight:400;line-height:1.63;color:oklch(0.551 0.027 264.364);margin:0;font-size:13px;line-height:1.4;display:inline-block;margin:0 0 10px;padding:4px 8px;border-radius:8px;font-weight:600;color:rgb(13, 18, 130);background:rgba(37, 211, 102, 0.08)\">02</span><h3 class=\"text-[#0D1282]\" style=\"font-family:Montserrat, montserrat, &quot;montserrat Fallback&quot;, sans-serif;font-size:16px;font-weight:400;line-height:1.5;color:rgb(41, 46, 62);margin:0\">Where we can help you study</h3><p class=\"text-gray-600\" style=\"font-family:Montserrat, montserrat, &quot;montserrat Fallback&quot;, sans-serif;font-size:clamp(14px,calc(14px + 2 * (100vw - 390px) / 1050),16px);font-weight:400;line-height:1.63;color:oklch(0.551 0.027 264.364);margin:0;margin-top:10px\">Admizz Education supports students applying to more than 12 countries. That list includes the UK, the US, Australia, Canada, New Zealand, South Korea, Germany, France, Finland, Denmark, Dubai and India. If you're weighing a few of these against each other, bring your questions to a counselor and they'll talk through what fits your plans.</p></div></div></div></section>" }} />{/* SEOAI:EXPANDEDCONTENT:END */}
<FAQ items={contactFaqs} />
    </main>
  );
}
