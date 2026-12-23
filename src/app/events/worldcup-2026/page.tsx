import type { Metadata } from "next";
import { LiveProvider } from "@/lib/wc2026/LiveProvider";
import { TimezoneProvider } from "@/lib/wc2026/TimezoneProvider";
import HeroCinematic from "@/components/wc2026/sections/HeroCinematic";
import TournamentPulse from "@/components/wc2026/sections/TournamentPulse";
import MatchOfTheDay from "@/components/wc2026/sections/MatchOfTheDay";
import TodaySchedule from "@/components/wc2026/sections/TodaySchedule";
import BracketViz from "@/components/wc2026/sections/BracketViz";
import GroupStandings from "@/components/wc2026/sections/GroupStandings";
import GoldenBoot from "@/components/wc2026/sections/GoldenBoot";
import PredictionCenter from "@/components/wc2026/sections/PredictionCenter";
import Leaderboard from "@/components/wc2026/sections/Leaderboard";
import PredictorsCircle from "@/components/wc2026/sections/PredictorsCircle";
import AdmizzStory from "@/components/wc2026/sections/AdmizzStory";

const CANONICAL = "https://admizzeducation.com/events/worldcup-2026";

export const metadata: Metadata = {
  title: "FIFA World Cup 2026 Live Hub & Predictor | Admizz",
  description:
    "World Cup 2026 hub: live scores, bracket, group standings and top scorers. Predict the next match to win prizes and free study-abroad counseling.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "FIFA World Cup 2026 Live Hub & Predictor | Admizz",
    description:
      "World Cup 2026 hub: live scores, bracket, group standings and top scorers. Predict the next match to win prizes and free study-abroad counseling.",
    url: CANONICAL,
    siteName: "Admizz Education",
    images: ["/images/hero/web-ad.webp"],
    type: "website",
  },
};

const EVENT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "FIFA World Cup 2026 — Admizz Tournament Hub",
  startDate: "2026-06-11T20:00:00-06:00",
  endDate: "2026-07-19T23:59:59-04:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  description:
    "Live FIFA World Cup 2026 hub — bracket, standings, top scorers, and a Predict & Win campaign from Admizz Education.",
  organizer: {
    "@type": "Organization",
    name: "Admizz Education",
    url: "https://admizzeducation.com",
  },
  location: { "@type": "VirtualLocation", url: CANONICAL },
  url: CANONICAL,
};

export default function WorldCup2026Page() {
  return (
    <div className="wc-root">
      <link rel="stylesheet" href="/events/css/worldcup-2026.css?v=20260723-c" precedence="default" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(EVENT_JSON_LD) }}
      />

      <TimezoneProvider>
        <LiveProvider>
          <HeroCinematic />
          <TournamentPulse />
          <MatchOfTheDay />
          <TodaySchedule />
          <BracketViz />
          {/* <PredictorsCircle /> */}
          <GroupStandings />
          {/* <GoldenBoot /> */}
          {/* <Leaderboard /> */}
          {/* <PredictionCenter /> */}
          <AdmizzStory />
        </LiveProvider>
      </TimezoneProvider>
    
{/* SEOAI:BREADCRUMBSCHEMA:START */}<div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "<script type=\"application/ld+json\">{\"@type\":\"BreadcrumbList\",\"@context\":\"https://schema.org\",\"itemListElement\":[{\"item\":\"https://admizzeducation.com/\",\"name\":\"Home\",\"@type\":\"ListItem\",\"position\":1},{\"item\":\"https://admizzeducation.com/events\",\"name\":\"Events\",\"@type\":\"ListItem\",\"position\":2},{\"item\":\"https://admizzeducation.com/events/worldcup-2026\",\"name\":\"FIFA World Cup 2026 Live Hub & Predictor\",\"@type\":\"ListItem\",\"position\":3}]}</script>" }} />{/* SEOAI:BREADCRUMBSCHEMA:END */}

{/* SEOAI:QACONTENT:START */}<><div className="wc-hero-eyebrow" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "\n  <details>\n    <summary>\n      <h3 class=\"wc-hero-title wc-display\">Which three countries are hosting the 2026 FIFA World Cup?</h3>\n    </summary>\n    <div class=\"wc-hero-lede\">Canada, the USA, and Mexico are jointly hosting the tournament across 16 cities.</div>\n  </details>\n  <details>\n    <summary>\n      <h3 class=\"wc-hero-title wc-display\">What prizes can you win by making accurate predictions?</h3>\n    </summary>\n    <div class=\"wc-hero-lede\">Grand prizes include a laptop, smartphone, and smartwatch for selected matches. You also unlock free IELTS and PTE test-prep plus a study-abroad counseling session with Admizz Education.</div>\n  </details>\n  <details>\n    <summary>\n      <h3 class=\"wc-hero-title wc-display\">How many nations are competing in the 2026 World Cup?</h3>\n    </summary>\n    <div class=\"wc-hero-lede\">48 nations are competing across the tournament, playing a total of 104 matches.</div>\n  </details>\n  <details>\n    <summary>\n      <h3 class=\"wc-hero-title wc-display\">When is the World Cup final taking place?</h3>\n    </summary>\n    <div class=\"wc-hero-lede\">The final is on Sunday, July 19 at MetLife Stadium, following the knockout rounds from June 28 to July 3.</div>\n  </details>\n" }} /><script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "{\"@type\":\"FAQPage\",\"@context\":\"https://schema.org\",\"mainEntity\":[{\"name\":\"Which three countries are hosting the 2026 FIFA World Cup?\",\"@type\":\"Question\",\"acceptedAnswer\":{\"text\":\"Canada, the USA, and Mexico are jointly hosting the tournament across 16 cities.\",\"@type\":\"Answer\"}},{\"name\":\"What prizes can you win by making accurate predictions?\",\"@type\":\"Question\",\"acceptedAnswer\":{\"text\":\"Grand prizes include a laptop, smartphone, and smartwatch for selected matches. You also unlock free IELTS and PTE test-prep plus a study-abroad counseling session with Admizz Education.\",\"@type\":\"Answer\"}},{\"name\":\"How many nations are competing in the 2026 World Cup?\",\"@type\":\"Question\",\"acceptedAnswer\":{\"text\":\"48 nations are competing across the tournament, playing a total of 104 matches.\",\"@type\":\"Answer\"}},{\"name\":\"When is the World Cup final taking place?\",\"@type\":\"Question\",\"acceptedAnswer\":{\"text\":\"The final is on Sunday, July 19 at MetLife Stadium, following the knockout rounds from June 28 to July 3.\",\"@type\":\"Answer\"}}]}" }} /></>{/* SEOAI:QACONTENT:END */}
</div>
  );
}
