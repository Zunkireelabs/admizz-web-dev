import type { Metadata } from "next";
import GeneratedDirectAnswer from "@/components/GeneratedDirectAnswer";

const answer = {
  "heading": "Admizz Education Pricing: What It Costs and How to Get a Quote",
  "directAnswer": "Admizz Education doesn't publish a fixed price list on its site. The company works with students in Nepal who want to study abroad, helping with university selection, application paperwork and visa guidance for destinations like the UK, the USA, South Korea and India. Because the support students need varies by country, course and stage, the cost of any paid service depends on your specific plan, so the honest answer is to ask directly rather than rely on a single quoted figure. The quickest way to get accurate numbers is to reach the team through the contact page and tell them where you want to study and which universities you're considering. Separately, Admizz does publish detailed cost guides for the money you'll actually spend on your studies, such as UK student visa fees and the total cost of studying in the UK from Nepal, which usually matter far more to your budget than any service fee.",
  "supportingSections": [
    {
      "heading": "What Admizz Education helps students with",
      "body": "The work centres on getting Nepalese students into universities abroad. That includes shortlisting courses and universities, preparing and submitting applications, and guiding you through the student visa process for the UK, USA, South Korea and India. The site also carries country guides and scholarship walkthroughs, from the Chevening and GKS scholarships to the COMPEX route for studying in India. If you want to understand the kind of support available before asking about fees, the study abroad from Nepal page is a good starting point."
    },
    {
      "heading": "The costs worth planning for",
      "body": "For most students the bigger budget lines are tuition, living costs and the visa, not a service fee. Admizz publishes figures for these so you can plan with real numbers. The UK student visa cost guide breaks down the application and health surcharge amounts, and the total cost of studying in the UK from Nepal guide pulls tuition, living and travel together. University-specific pages, such as London Metropolitan University and the University of East London, list international fees by course. Use these to build a realistic budget, then talk to the team about the rest."
    }
  ],
  "featuredImage": {
    "url": "https://images.pexels.com/photos/262470/pexels-photo-262470.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "alt": "Focused image of handwritten business notes with calculator emphasizing pricing strategy."
  }
};

export const metadata: Metadata = {
  title: "Admizz Education Pricing: What It Costs and How to Get a Quote",
  description: "Admizz Education doesn't publish a fixed price list on its site. The company works with students in Nepal who want to study abroad, helping with university",
  alternates: { canonical: "https://admizzeducation.com/answers/admizz-education-pricing-what-it-costs-and-how-to-get-a-quote" },
};

export default function Page() {
  return <GeneratedDirectAnswer {...answer} />;
}
