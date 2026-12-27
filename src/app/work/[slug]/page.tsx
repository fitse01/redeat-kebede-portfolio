import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, publishedProjects } from "@/content/portfolio";
import { ProjectDetail } from "@/components/work/ProjectDetail";
import { PERSON_ID, SITE_URL, WEBSITE_ID, jsonLd } from "@/lib/site";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const title = `${project.title} | Case study`;
  const description = `${project.summary} Built by Redeat Kebede with ${project.stack.slice(0, 4).join(", ")}.`;
  const url = `/work/${project.slug}`;
  const images = [{ url: project.coverUrl, alt: project.coverAlt }];
  return {
    title,
    description,
    keywords: [project.title, "Redeat Kebede", "case study", ...project.stack],
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description, images, authors: ["Redeat Kebede"] },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ProjectPage({ params }: RouteProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const url = `${SITE_URL}/work/${project.slug}/`;
  const image = project.coverUrl.startsWith("http") ? project.coverUrl : `${SITE_URL}${project.coverUrl}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.title,
        headline: `${project.title} | Case study`,
        description: project.summary,
        url,
        image,
        dateCreated: String(project.year),
        keywords: project.stack.join(", "),
        genre: project.category,
        inLanguage: "en-US",
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
        ...(project.liveUrl && { sameAs: project.liveUrl }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />
      <ProjectDetail project={project} />
    </>
  );
}
