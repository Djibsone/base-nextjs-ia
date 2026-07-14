import Counter from "./components/counter";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1>Bienvenue sur mon application</h1>
      <Counter />
    </main>
  );
}
