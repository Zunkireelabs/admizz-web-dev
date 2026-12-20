import type { Metadata } from "next";
import GeneratedBlogPost from "@/components/GeneratedBlogPost";

const post = {
  "title": "Study Abroad Planning From Nepal: A Step by Step Checklist",
  "slug": "study-abroad-planning-from-nepal-a-step-by-step-checklist",
  "sections": [
    {
      "heading": "Choose, test and apply",
      "body": "Pick your subject and country, then check each course for entry and English requirements. Book your English test early enough to retake it if needed. Apply to a small number of courses that match your marks and budget, and keep a copy of everything you submit."
    },
    {
      "heading": "Plan the money early",
      "body": "For a UK Student visa you show the course fee for one academic year (up to 9 months) plus living money: £1,570 a month in London or £1,203 a month outside London, for up to 9 months. The funds must be held for at least 28 days in a row, ending within 31 days of the day you apply. See the [official money rules](https://www.gov.uk/student-visa/money)."
    },
    {
      "heading": "Documents and visa",
      "body": "You need a current passport and a Confirmation of Acceptance for Studies from your university. Depending on your circumstances you may also need proof of funds, tuberculosis test results or other items listed under [documents you must provide](https://www.gov.uk/student-visa/documents-you-must-provide). Nepali students also need a [No Objection Certificate](https://admizzeducation.com/how-to-get-your-noc-from-nepal-for-study-abroad) before going abroad to study."
    },
    {
      "heading": "Sources",
      "body": "- [GOV.UK: Student visa](https://www.gov.uk/student-visa)\n- [GOV.UK: Student visa, money you need](https://www.gov.uk/student-visa/money)\n- [GOV.UK: Student visa, documents you must provide](https://www.gov.uk/student-visa/documents-you-must-provide)"
    }
  ],
  "featuredImage": {
    "url": "/images/blog/study-abroad-intakes-2027-uk-usa-canada-australia-nepali-students.webp",
    "alt": "Checklist for planning study abroad from Nepal"
  },
  "categories": [
    {
      "slug": "study-abroad",
      "title": "Study Abroad"
    },
    {
      "slug": "for-nepalese-students",
      "title": "Nepali Students"
    }
  ],
  "publishedAt": "2026-12-19T07:20:00.958Z",
  "path": "/study-abroad-planning-from-nepal-a-step-by-step-checklist",
  "quickAnswer": "Plan in this order: course, English test, application and offer, money, documents, then visa. For a UK Student visa you can apply from outside the UK up to 6 months before the course starts.",
  "faqItems": [
    {
      "question": "How early should I start planning?",
      "answer": "About a year before your intended intake gives time for an English test, applications, funds and the visa."
    },
    {
      "question": "How long does a UK Student visa decision take?",
      "answer": "GOV.UK says you will usually get a decision within 3 weeks if you apply from outside the UK."
    },
    {
      "question": "Do these money rules apply to other countries?",
      "answer": "No. They are the UK rules. Canada, Australia, the USA and others set their own."
    }
  ]
};

export const metadata: Metadata = {
  title: "Study Abroad Planning From Nepal: A Step by Step Checklist",
  description: "A clear study abroad planning checklist for Nepali students: course, English test, offer, funds, documents and visa, in the order to do them.",
  alternates: { canonical: "https://admizzeducation.com/study-abroad-planning-from-nepal-a-step-by-step-checklist" },
};

export default function Page() {
  return <GeneratedBlogPost {...post} />;
}
