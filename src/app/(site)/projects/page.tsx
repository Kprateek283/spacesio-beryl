import { getProjects } from "@/lib/api/projects";
import { ProjectFullBleedList } from "@/components/projects/ProjectFullBleedList";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/projects",
  title: "Projects",
  description: "Architectural flooring, wall covering, and exterior surface projects shaped by precision and purpose.",
});

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="bg-background mt-14 md:mt-16 -mb-12">
      <h1 className="sr-only">Spacesio Beryl Architectural Surface Projects</h1>
      <ProjectFullBleedList projects={projects} />
    </div>
  );
}
