/**
 * Pre-build script: Generates public/sitemap.xml
 *
 * Reads blog post and category slugs from src/content/blog (CRET-12),
 * combines with static page paths, and writes sitemap.xml.
 *
 * Run before `next build` so the file gets copied to out/.
 */

import fs from "fs";
import { execFileSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import { readFileSync as __rf } from "node:fs";
const RETIRED = JSON.parse(__rf(new URL("../src/data/retired-posts.json", import.meta.url), "utf8")).slugs;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const BASE_URL = "https://admizzeducation.com";

const CONTENT_DIR = path.join(ROOT, "src", "content", "blog");

// Blog posts and categories now come from committed files. Both lists reproduce
// the filters the old GROQ queries applied, so the sitemap keeps the same URLs.
function readBlogIndex() {
  const file = path.join(CONTENT_DIR, "index.json");
  return JSON.parse(fs.readFileSync(file, "utf-8")).filter((p) => !RETIRED.includes(p.slug));
}

function readBlogCategories() {
  const file = path.join(CONTENT_DIR, "categories.json");
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}

// Static pages with priorities (no trailing slashes, no thank-you/utility pages)
const staticPages = [
  { path: "/", priority: 1.0, freq: "daily" },
  { path: "/match-your-destination", priority: 0.9, freq: "monthly" },
  { path: "/about", priority: 0.8, freq: "monthly" },
  { path: "/contact", priority: 0.8, freq: "monthly" },
  { path: "/blogs", priority: 0.9, freq: "daily" },
  { path: "/register", priority: 0.8, freq: "monthly" },
  { path: "/test-prep", priority: 0.7, freq: "monthly" },
  { path: "/scholarship-assistance-in-nepal", priority: 0.7, freq: "monthly" },
  { path: "/visa-assistance-for-study-abroad", priority: 0.7, freq: "monthly" },
  { path: "/career-counseling-for-international-students", priority: 0.7, freq: "monthly" },
  { path: "/study-destinations", priority: 0.8, freq: "monthly" },
  { path: "/privacy-policy", priority: 0.3, freq: "yearly" },
  { path: "/cookie-policy", priority: 0.3, freq: "yearly" },
  { path: "/terms-of-service", priority: 0.3, freq: "yearly" },
  { path: "/universities", priority: 0.7, freq: "monthly" },
  { path: "/recruitment-partners", priority: 0.7, freq: "monthly" },
  { path: "/affiliate", priority: 0.8, freq: "monthly" },
  { path: "/careers", priority: 0.6, freq: "monthly" },
  // Country pages (main)
  { path: "/study-in-the-usa", priority: 0.8, freq: "monthly" },
  { path: "/study-in-the-uk", priority: 0.8, freq: "monthly" },
  { path: "/study-in-australia", priority: 0.8, freq: "monthly" },
  { path: "/study-in-canada", priority: 0.8, freq: "monthly" },
  { path: "/study-in-newzealand", priority: 0.8, freq: "monthly" },
  { path: "/study-in-south-korea", priority: 0.8, freq: "monthly" },
  { path: "/study-in-india", priority: 0.8, freq: "monthly" },
  { path: "/study-in-france", priority: 0.8, freq: "monthly" },
  { path: "/study-in-germany", priority: 0.8, freq: "monthly" },
  { path: "/study-in-finland", priority: 0.8, freq: "monthly" },
  { path: "/study-in-nepal", priority: 0.8, freq: "monthly" },
  { path: "/study-in-denmark", priority: 0.8, freq: "monthly" },
  { path: "/study-in-dubai", priority: 0.8, freq: "monthly" },
  // Nepal variant pages
  { path: "/study-in-canada-from-nepal", priority: 0.7, freq: "monthly" },
  { path: "/study-in-australia-from-nepal", priority: 0.7, freq: "monthly" },
  { path: "/study-in-south-korea-from-nepal", priority: 0.7, freq: "monthly" },
  { path: "/study-in-india-from-nepal", priority: 0.7, freq: "monthly" },
  { path: "/study-in-france-from-nepal", priority: 0.7, freq: "monthly" },
  { path: "/study-in-newzealand-from-nepal", priority: 0.7, freq: "monthly" },
  { path: "/study-in-uk-from-nepal", priority: 0.7, freq: "monthly" },
  { path: "/study-in-usa-from-nepal", priority: 0.7, freq: "monthly" },
  { path: "/study-in-denmark-from-nepal", priority: 0.7, freq: "monthly" },
  // /study-in-uae-from-nepal duplicates this page, so it is noindex and not listed.
  { path: "/study-in-dubai-from-nepal", priority: 0.7, freq: "monthly" },
  { path: "/study-in-finland-from-nepal", priority: 0.7, freq: "monthly" },
  { path: "/study-abroad-from-nepal", priority: 0.8, freq: "monthly" },
  { path: "/uk-student-visa-from-nepal", priority: 0.8, freq: "monthly" },
  // SEO landing pages
  { path: "/education-partner-in-kathmandu", priority: 0.7, freq: "monthly" },
  { path: "/top-education-partner-in-nepal", priority: 0.8, freq: "monthly" },
  { path: "/accreditation-and-results", priority: 0.6, freq: "monthly" },
  { path: "/study-abroad-rule-updates", priority: 0.8, freq: "weekly" },
  { path: "/study-abroad-rule-changes", priority: 0.8, freq: "weekly" },
  // City landing pages
  { path: "/birgunj", priority: 0.7, freq: "monthly" },
  { path: "/janakpur", priority: 0.7, freq: "monthly" },
  // Campaign pages
  { path: "/campaign", priority: 0.5, freq: "monthly" },
  { path: "/campaign-uk", priority: 0.5, freq: "monthly" },
  { path: "/study-abroad/free-counseling-in-kathmandu", priority: 0.5, freq: "monthly" },
  // Event legal pages
  { path: "/events/spin-and-win-terms-and-conditions", priority: 0.3, freq: "yearly" },
  // World Cup 2026 campaign
  { path: "/events/worldcup-2026", priority: 0.7, freq: "weekly" },
  // IELTS Strategy Workshop
  { path: "/events/ielts-workshop", priority: 0.7, freq: "weekly" },
  // UK Education Expo (October 2026)
  { path: "/events/uk-education-expo-oct-2026", priority: 0.8, freq: "weekly" },
  { path: "/events", priority: 0.6, freq: "weekly" },
];

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toISODate(dateStr) {
  try {
    return new Date(dateStr).toISOString().split("T")[0];
  } catch {
    return new Date().toISOString().split("T")[0];
  }
}

// Real last-modified date for a static page: the date of the last git commit
// that touched its source file(s). Returns null when git history isn't
// available (e.g. a shallow/no-.git build) so the sitemap omits <lastmod>
// instead of claiming every page changed on every build.
function gitLastmod(files) {
  let latest = null;
  for (const f of files) {
    if (!fs.existsSync(path.join(ROOT, f))) continue;
    try {
      const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", f], {
        cwd: ROOT,
        stdio: ["ignore", "pipe", "ignore"],
      }).toString().trim();
      if (out && (!latest || out > latest)) latest = out;
    } catch {
      return null;
    }
  }
  return latest;
}

function staticPageSource(p) {
  return p === "/" ? ["src/app/page.tsx"] : [`src/app${p}/page.tsx`];
}

// Locally-generated blog posts (Action Center's blog-outline target,
// src/app/blogs/<slug>/page.tsx) are not in src/content/blog — src/data/generated-posts.json
// is their manifest (written by frontend.js's computeGeneratedPostsManifestUpdate
// in the same commit as the post file). Without this, a generated post is
// reachable by direct URL/internal links but never submitted for indexing.
function readGeneratedPosts() {
  const manifestPath = path.join(ROOT, "src", "data", "generated-posts.json");
  if (!fs.existsSync(manifestPath)) return [];
  try {
    return JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
  } catch {
    return [];
  }
}

// Locally-generated direct-answer pages (Action Center's direct-answer
// target, src/app/answers/<slug>/page.tsx) have no manifest — walk the
// directory instead, same info a sitemap entry needs (just the URL) is
// already implied by the directory existing.
function readGeneratedDirectAnswerSlugs() {
  const dir = path.join(ROOT, "src", "app", "answers");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(dir, e.name, "page.tsx")))
    .map((e) => e.name);
}

// Slugs that have their own page file under src/app (they win over [slug]).
function repoPageSlugs() {
  const dir = path.join(ROOT, "src", "app");
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(dir, e.name, "page.tsx")))
    .map((e) => e.name);
}

async function main() {
  console.log("Generating sitemap.xml...");

  // A post flagged seo.noIndex renders <meta robots noindex> (see
  // src/app/[slug]/page.tsx), so it must not be in the sitemap either, unless a
  // repo page overrides the slug (those pages set their own robots).
  const blogIndex = readBlogIndex();
  const overrides = repoPageSlugs();
  const posts = blogIndex
    .filter((p) => !p.noIndex || overrides.includes(p.slug))
    .map((p) => ({ slug: p.slug, publishedAt: p.publishedAt, _updatedAt: p.updatedAt }))
    .sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));

  // Only categories with a post: the category page noindexes empty ones (soft-404
  // in Search Console), so listing them here would contradict the page. Same
  // filter the old category query applied via references().
  const usedCategorySlugs = new Set(blogIndex.flatMap((p) => (p.categories || []).map((c) => c.slug)));
  const categories = readBlogCategories()
    .filter((c) => usedCategorySlugs.has(c.slug.current))
    .map((c) => ({ slug: c.slug.current, _updatedAt: c._updatedAt }));

  const generatedPosts = readGeneratedPosts();
  const generatedAnswerSlugs = readGeneratedDirectAnswerSlugs();

  console.log(`  Found ${posts.length} repo blog posts, ${categories.length} categories, ${generatedPosts.length} locally-generated posts, ${generatedAnswerSlugs.length} direct-answer pages`);

  const today = new Date().toISOString().split("T")[0];

  let urls = [];

  // Static pages
  for (const page of staticPages) {
    urls.push({
      loc: `${BASE_URL}${page.path}`,
      lastmod: gitLastmod(staticPageSource(page.path)),
      changefreq: page.freq,
      priority: page.priority,
    });
  }

  // Blog posts
  for (const post of posts) {
    urls.push({
      loc: `${BASE_URL}/${post.slug}`,
      lastmod: toISODate(post._updatedAt || post.publishedAt),
      changefreq: "monthly",
      priority: 0.6,
    });
  }

  // Categories
  for (const cat of categories) {
    urls.push({
      loc: `${BASE_URL}/category/${cat.slug}`,
      lastmod: cat._updatedAt ? toISODate(cat._updatedAt) : null,
      changefreq: "weekly",
      priority: 0.5,
    });
  }

  // Locally-generated blog posts (not in src/content/blog — see readGeneratedPosts)
  for (const post of generatedPosts) {
    if (!post.href) continue;
    urls.push({
      loc: `${BASE_URL}${post.href}`,
      lastmod: post.publishedAt ? toISODate(post.publishedAt) : today,
      changefreq: "monthly",
      priority: 0.6,
    });
  }

  // Locally-generated direct-answer pages
  for (const slug of generatedAnswerSlugs) {
    urls.push({
      loc: `${BASE_URL}/answers/${slug}`,
      lastmod: gitLastmod([`src/app/answers/${slug}/page.tsx`]),
      changefreq: "monthly",
      priority: 0.6,
    });
  }

  // A slug can exist both in src/content/blog and as a repo page; keep the first entry only.
  const seenLocs = new Set();
  urls = urls.filter((u) => (seenLocs.has(u.loc) ? false : (seenLocs.add(u.loc), true)));

  // Build XML
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
${u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>\n` : ""}    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  const outPath = path.join(ROOT, "public", "sitemap.xml");
  fs.writeFileSync(outPath, xml, "utf-8");

  console.log(`  Written ${urls.length} URLs to public/sitemap.xml`);
  console.log(`    Static pages:          ${staticPages.length}`);
  console.log(`    Content blog posts:    ${posts.length}`);
  console.log(`    Categories:            ${categories.length}`);
  console.log(`    Generated blog posts:  ${generatedPosts.length}`);
  console.log(`    Generated answers:     ${generatedAnswerSlugs.length}`);
  console.log("  Done!");
}

main().catch((err) => {
  console.error("Error generating sitemap:", err);
  process.exit(1);
});
