
const PropertyCard = ({ property, onClick }) => {
  const handleImageError = (e) => {
    e.target.src = "https://placehold.co/400x250?text=360+View";
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-transform hover:scale-[1.02] cursor-pointer overflow-hidden"
    >
      <img
        src={property.image}
        alt={property.title}
        onError={handleImageError}
        className="w-full h-48 object-cover"
      />

      <div className="p-4 flex flex-col gap-2">
        {/* Row 1 - Title */}
        <div className="font-bold text-gray-800 text-lg">
          {property.title}
        </div>

        {/* Row 2 - Area and BHK */}
        <div className="text-sm text-gray-500">
          {property.bhk}BHK · {property.area} sq ft
        </div>

        {/* Row 3 - Location */}
        <div className="text-sm text-gray-500 flex items-center gap-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4 flex-shrink-0"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
            />
          </svg>
          <span className="truncate">{property.sector}, {property.city}</span>
        </div>

        {/* Row 4 - Price */}
        <div className="text-teal-600 font-bold text-xl">
          ₹{property.price} Lakhs
        </div>

        {/* Row 5 - Tags row */}
        <div className="flex flex-wrap gap-2">
          {property.tags && property.tags.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="text-xs border border-teal-500 text-teal-700 rounded-full px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Row 6 - View Details button */}
        <button className="mt-2 w-full py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-medium transition-colors">
          View Details →
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;
