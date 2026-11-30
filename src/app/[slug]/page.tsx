import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/Blocks";
import { pages } from "@/lib/pages";

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) return {};
  return { title: page.title, description: page.description, alternates: { canonical: `/${slug}` } };
}

export default async function InnerPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return <Blocks blocks={page.blocks} />;
}
