export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="border border-gray-200 rounded-lg shadow-sm p-6 bg-white hover:shadow-md transition-shadow">
      {children}
    </div>
  );
}
