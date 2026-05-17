
export default function SkeletonCard() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg animate-pulse">
      <div className="h-5 bg-gray-300 rounded w-3/4 mb-4"></div>
      <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-5/6 mb-4"></div>

      <div className="flex gap-2">
        <div className="h-8 w-16 bg-gray-300 rounded"></div>
        <div className="h-8 w-16 bg-gray-300 rounded"></div>
        <div className="h-8 w-16 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
}