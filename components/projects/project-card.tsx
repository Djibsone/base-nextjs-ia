import Link from "next/link";
import Badge from "@/components/ui/badge";
import Card from "@/components/ui/card";
import DeleteButton from "@/components/projects/delete-button"; // ← un seul import propre
import type { Project } from "@/app/projects/page";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card variant="bordered">
      <Link href={`/projects/${project.id}`} className="block space-y-3">
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            {project.name}
          </h2>
          <Badge status={project.status} />
        </div>
        <p className="text-sm text-gray-500">{project.description}</p>
        <p className="text-2xl font-bold text-gray-900">
          ${project.price.toFixed(2)}
        </p>
      </Link>

      <div className="flex justify-end mt-4">
        <DeleteButton projectId={project.id} projectName={project.name} />
      </div>
    </Card>
  );
}
