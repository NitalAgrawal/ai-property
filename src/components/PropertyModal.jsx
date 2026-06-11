import { useEffect, useState } from 'react';
import { callLLM } from '../hooks/useOpenRouter.js';

const PropertyModal = ({ property, userQuery, onClose }) => {
  const [summary, setSummary] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchSummary = async () => {
      setSummaryLoading(true);
      const prompt = `You are an AI property assistant for 360 Ghar,
India's AI-powered real estate platform.
The user searched for: ${userQuery}
They are viewing: ${property.title} in ${property.sector}, ${property.city} at ₹${property.price} Lakhs.
Amenities available: ${property.amenities.join(", ")}.
Write a personalised 2-3 line summary explaining specifically
why this property matches what the user was looking for.
Reference their original search query directly.
Be warm, specific and helpful.
Plain paragraph only. No bullet points. No headings.`;

      const result = await callLLM(prompt);
      
      if (isMounted) {
        setSummary(result);
        setSummaryLoading(false);
      }
    };

    fetchSummary();

    return () => {
      isMounted = false;
    };
  }, [userQuery, property]);

  const handleImageError = (e) => {
    e.target.src = "https://placehold.co/400x250?text=360+View";
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-lg overflow-y-auto max-h-[90vh] relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 flex flex-col gap-4">
          {/* Close button */}
          <div
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl font-bold leading-none cursor-pointer"
            onClick={onClose}
          >
            ×
          </div>

          {/* Image */}
          <img
            className="w-full h-52 object-cover rounded-xl"
            src={property.image}
            alt={property.title}
            onError={handleImageError}
          />

          {/* Title */}
          <div className="text-xl font-bold text-gray-800">
            {property.title}
          </div>

          {/* BHK and area */}
          <div className="text-sm text-gray-500">
            {property.bhk}BHK · {property.area} sq ft
          </div>

          {/* Location */}
          <div className="text-sm text-gray-500">
            {property.sector}, {property.city}
          </div>

          {/* Price */}
          <div className="text-2xl font-bold text-teal-600">
            ₹{property.price} Lakhs
          </div>

          {/* Amenities Heading */}
          <div className="text-sm font-semibold text-gray-700">
            Amenities
          </div>

          {/* Amenities Badges */}
          <div className="flex flex-wrap gap-2">
            {property.amenities.map((amenity, index) => (
              <span
                key={index}
                className="text-xs bg-gray-100 text-gray-600 rounded-full px-3 py-1 capitalize"
              >
                {amenity}
              </span>
            ))}
          </div>

          {/* Horizontal divider */}
          <hr className="border-gray-200" />

          {/* AI Summary Section */}
          <div>
            <div className="text-sm font-semibold text-teal-600 mb-1">
              ✨ AI Match Summary
            </div>

            {summaryLoading ? (
              <>
                <div className="h-4 bg-gray-200 rounded animate-pulse mb-2 w-full"></div>
                <div className="h-4 bg-gray-200 rounded animate-pulse mb-2 w-4/5"></div>
                <div className="h-4 bg-gray-200 rounded animate-pulse mb-2 w-3/5"></div>
              </>
            ) : summary ? (
              <p className="text-sm text-gray-600 leading-relaxed">
                {summary}
              </p>
            ) : (
              <p className="text-sm text-gray-400 italic">
                Unable to generate summary. Please try again.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyModal;
