import { useState } from 'react';
import properties from './data/properties.js';
import { parseQuery } from './hooks/useQueryParser.js';
import { filterProperties } from './hooks/useFilteredProperties.js';
import SearchBar from './components/SearchBar.jsx';
import PropertyCard from './components/PropertyCard.jsx';
import PropertyModal from './components/PropertyModal.jsx';
import SkeletonCard from './components/SkeletonCard.jsx';

function App() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(null);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (userQuery) => {
    setIsLoading(true);
    setQuery(userQuery);
    setHasSearched(true);
    setSelectedProperty(null);
    const parsed = await parseQuery(userQuery);
    setFilters(parsed);
    setIsLoading(false);
  };

  const displayed = filters
    ? filterProperties(properties, filters)
    : properties;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero section */}
      <div className="bg-gradient-to-b from-teal-50 to-gray-50 pt-12 pb-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Logo/brand row */}
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              360
            </div>
            <div className="text-2xl font-bold text-gray-800">
              Ghar
            </div>
          </div>

          {/* Tagline */}
          <p className="text-gray-500 text-sm mb-6">
            India's AI & VR-Powered Property Search
          </p>

          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>
      </div>

      {/* Results section */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {isLoading ? (
          <>
            <div className="h-4 w-48 bg-gray-200 rounded animate-pulse mb-6"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </>
        ) : hasSearched ? (
          <>
            <p className="text-sm text-gray-500 mb-6">
              Showing {displayed.length} properties matching your search
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayed.map((p) => (
                <PropertyCard key={p.id} property={p} onClick={() => setSelectedProperty(p)} />
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-6">
              Explore all properties in Gurgaon
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayed.map((p) => (
                <PropertyCard key={p.id} property={p} onClick={() => setSelectedProperty(p)} />
              ))}
            </div>
          </>
        )}
      </div>

      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          userQuery={query}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </div>
  );
}

export default App;
