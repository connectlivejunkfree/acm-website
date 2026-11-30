import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { navigation } from "@/lib/content";

// Milestone 1 placeholder for the pages built in milestone 2.
// Delete this file once every page below has its own folder in src/app.
const pages = [...navigation.footer];

export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.href.slice(1) }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = pages.find((p) => p.href === `/${slug}`);
  return { title: page?.label ?? "Page" };
}

export default async function PlaceholderPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = pages.find((p) => p.href === `/${slug}`);
  if (!page) notFound();
  return (
    <section className="section">
      <div className="container placeholder">
        <p className="eyebrow">Coming in milestone 2</p>
        <h1>{page.label}</h1>
        <p>This page is designed after the homepage, navigation and footer are approved.</p>
        <Link className="btn btn--primary" href="/">
          Back to the homepage
        </Link>
      </div>
    </section>
  );
}
