export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div>
      <h1 className="text-shadow-lg font-bold p-2">Project - {id}</h1>
    </div>
  );
}
