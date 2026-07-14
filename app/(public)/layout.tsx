// app/(public)/layout.tsx — uniquement sur /projects, /about, etc.
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <header>Header public avec logo et menu</header>
      <main>{children}</main>
      <footer>Footer public</footer>
    </div>
  );
}
