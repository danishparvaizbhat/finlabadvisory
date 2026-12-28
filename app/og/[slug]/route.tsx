import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getArticles } from "@/content/insights";
import { pages, site } from "@/content/site";
import { brand } from "@/lib/brand";

export const dynamic = "force-static";
export const dynamicParams = false;

const titles = new Map<string, string>([
  ...Object.entries(pages).map(([key, page]) => [key, page.ogTitle] as const),
  ...getArticles().map((article) => [article.slug, article.title] as const),
]);

export function generateStaticParams() {
  // The plain address stays available for links shared before versions were added.
  return [...titles.keys()].flatMap((slug) => [{ slug }, { slug: `${slug}-${site.previewVersion}` }]);
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = titles.get(slug) ?? titles.get(slug.replace(new RegExp(`-${site.previewVersion}$`), ""));
  if (!title) return new Response("Not found", { status: 404 });
  const font = await readFile(join(process.cwd(), "assets/archivo-latin-600-normal.woff"));
  const mark = await readFile(join(process.cwd(), "assets/logo-mark.png"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: brand.primaryDark,
          color: brand.primaryForeground,
          padding: "64px 72px 0",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 38 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered to a PNG, not to the page */}
          <img alt="" width="84" height="84" src={`data:image/png;base64,${mark}`} style={{ width: 84, height: 84, marginRight: 20 }} />
          FinLab Advisory
        </div>
        <div style={{ display: "flex", marginTop: 36, fontSize: 68, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 28, color: brand.mutedOnDark }}>{site.previewLocation}</div>
        <svg width="1200" height="190" viewBox="0 0 1200 190" style={{ position: "absolute", left: 0, bottom: 0 }}>
          {[34, 44, 40, 54, 50, 64, 60, 74, 70, 84, 80, 96, 104, 112, 122, 130, 142, 152].map((height, i) => (
            <rect key={i} x={20 + i * 66} y={190 - height} width="30" height={height} fill={brand.borderOnDark} />
          ))}
          <path
            d="M0 150 C 200 140, 380 122, 600 98 S 980 40, 1200 14"
            fill="none"
            stroke={brand.accentOnDark}
            strokeWidth="5"
          />
        </svg>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Archivo", data: font, weight: 600 }] },
  );
}
