async function getData() {
  // Simule un appel API qui prend 2 secondes
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return { username: "Jean", projects: 12 };
}

export default async function DashboardPage() {
  const data = await getData();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Bonjour, {data.username}</h1>
      <p>{data.projects} projets actifs</p>
    </div>
  );
}
