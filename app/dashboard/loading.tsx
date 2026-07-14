export default function DashboardLoading() {
  return (
    <div className="space-y-4 p-8">
      {/* Skeleton d'un titre */}
      <div className="h-8 w-64 bg-gray-200 rounded animate-pulse" />

      {/* Skeleton de cartes */}
      <div className="grid grid-cols-3 gap-4">
        <div className="h-32 bg-gray-200 rounded animate-pulse" />
        <div className="h-32 bg-gray-200 rounded animate-pulse" />
        <div className="h-32 bg-gray-200 rounded animate-pulse" />
      </div>
    </div>
  );
}
