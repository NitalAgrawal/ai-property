
const SkeletonCard = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden animate-pulse">
      {/* 1. Image placeholder */}
      <div className="w-full h-48 bg-gray-200"></div>

      {/* 2. Content section */}
      <div className="p-4 flex flex-col gap-3">
        {/* Title bar */}
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>

        {/* Subtitle bar */}
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>

        {/* Location bar */}
        <div className="h-3 bg-gray-200 rounded w-2/3"></div>

        {/* Price bar */}
        <div className="h-5 bg-gray-200 rounded w-1/3"></div>

        {/* Tags row */}
        <div className="flex gap-2">
          <div className="h-5 bg-gray-200 rounded-full w-20"></div>
          <div className="h-5 bg-gray-200 rounded-full w-24"></div>
        </div>

        {/* Button placeholder */}
        <div className="h-9 bg-gray-200 rounded-xl w-full mt-2"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
