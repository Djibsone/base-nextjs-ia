import { notFound } from "next/navigation";

const projects = [
  { id: "1", title: "Project 1" },
  { id: "2", title: "Project 2" },
];

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  // Si le projet n'existe pas → affiche not-found.tsx
  if (!project) {
    notFound();
  }

  return (
    <div>
      <h1>{project.title}</h1>
    </div>
  );
}
