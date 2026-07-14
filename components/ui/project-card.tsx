import type { Project } from '@/app/projects/page';
import Link from "next/link";
import Badge from "./badge";
import Card from "./card";
import Button from "./button";

export default function ProjectCard({project}: {project: Project}) {
  return (
    <Card>
      <Link href={`/projects/${project.id}`} className="block space-y-3">
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-semibold text-gray-900">{project.name}</h2>
          <Badge status={project.status} />
        </div>
        <p className="text-sm text-gray-500">{project.description}</p>
        <Button label="Voir le projet" variant="primary" />
      </Link>
    </Card>
  );
}
