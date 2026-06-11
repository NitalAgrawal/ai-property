export const filterProperties = (properties, filters) => {
  let filtered = [...properties];

  // BHK filter
  if (filters.bhk !== null && filters.bhk !== undefined) {
    filtered = filtered.filter(property => property.bhk === filters.bhk);
  }

  // Max Price filter
  if (filters.maxPrice !== null && filters.maxPrice !== undefined) {
    filtered = filtered.filter(property => property.price <= filters.maxPrice);
  }

  // Min Price filter
  if (filters.minPrice !== null && filters.minPrice !== undefined) {
    filtered = filtered.filter(property => property.price >= filters.minPrice);
  }

  // Sector filter
  if (filters.sector !== null && filters.sector !== undefined && filters.sector.trim() !== '') {
    filtered = filtered.filter(property => 
      property.sector.toLowerCase().includes(filters.sector.toLowerCase())
    );
  }

  // Amenities filter
  if (Array.isArray(filters.amenities) && filters.amenities.length > 0) {
    filtered = filtered.filter(property => {
      return filters.amenities.some(filterAmenity => {
        const lowerFilter = filterAmenity.toLowerCase();
        return property.amenities.some(propAmenity => 
          propAmenity.toLowerCase().includes(lowerFilter)
        );
      });
    });
  }

  // Fallback if result is empty
  if (filtered.length === 0) {
    return properties;
  }

  return filtered;
};
