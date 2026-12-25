import type { Metadata } from "next";
import CityLandingTemplate from "@/components/city-landing/CityLandingTemplate";
import { birgunjData } from "@/data/cities/birgunj";

export const metadata: Metadata = {
  title: birgunjData.meta.title,
  description: birgunjData.meta.description,
  alternates: { canonical: birgunjData.meta.canonical },
  openGraph: {
    title: birgunjData.meta.title,
    description: birgunjData.meta.description,
    url: birgunjData.meta.canonical,
    siteName: "Admizz Education",
    images: [
      {
        url: birgunjData.meta.ogImage,
        width: 1200,
        height: 630,
        alt: birgunjData.meta.title,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: birgunjData.meta.title,
    description: birgunjData.meta.description,
    images: [birgunjData.meta.ogImage],
  },
};

export default function BirgunjPage() {
  return <>
{/* SEOAI:BREADCRUMBSCHEMA:START */}<div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "<script type=\"application/ld+json\">{\"@type\":\"BreadcrumbList\",\"@context\":\"https://schema.org\",\"itemListElement\":[{\"item\":\"https://admizzeducation.com/\",\"name\":\"Home\",\"@type\":\"ListItem\",\"position\":1},{\"item\":\"https://admizzeducation.com/birgunj\",\"name\":\"Birgunj\",\"@type\":\"ListItem\",\"position\":2}]}</script>" }} />{/* SEOAI:BREADCRUMBSCHEMA:END */}
<CityLandingTemplate data={birgunjData} />
</>;
}
