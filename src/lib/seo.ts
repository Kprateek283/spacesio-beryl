import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

const DEFAULT_OG_IMAGE = "/assets/images/landing/hero.jpg";

/** Safely serialize JSON-LD so `</script>` inside content can never close the tag. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Ensures an image path is an absolute URL for Open Graph / structured data. */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${siteConfig.url}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

/**
 * Shared page metadata builder. Next.js shallow-replaces nested openGraph/twitter
 * objects from parent layouts, so every page uses this helper to keep type,
 * siteName, locale, twitter.card and images intact.
 */
export function buildMetadata({
  path,
  title,
  description,
  image,
  imageAlt,
  absoluteTitle = false,
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  const ogImageUrl = image || DEFAULT_OG_IMAGE;
  const canonical = path === "/" ? "/" : path;
  const url = path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_IN",
      url,
      title: fullTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt || fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

/** FAQPage structured data matching visible questions and answers. */
export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}
