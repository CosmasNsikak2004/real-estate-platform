import React, { useState } from 'react';
import { Filter, Grid, List, Map, ArrowLeft } from 'lucide-react';
import { Property, SearchFilters } from '../types';
import { SearchBar } from './SearchBar';
import { PropertyCard } from './PropertyCard';
import { formatNumber } from '../utils/formatters';

interface PropertySearchProps {
  properties: Property[];
  filters: SearchFilters;
  onPropertyView: (property: Property) => void;
  onBack: () => void;
  onSearch: (filters: SearchFilters) => void;
}

export const PropertySearch: React.FC<PropertySearchProps> = ({
  properties,
  filters,
  onPropertyView,
  onBack,
  onSearch
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'newest' | 'beds'>('newest');

  const sortedProperties = [...properties].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'beds':
        return b.bedrooms - a.bedrooms;
      case 'newest':
      default:
        return b.yearBuilt - a.yearBuilt;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </button>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'map' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  <Map className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="beds">Most Bedrooms</option>
              </select>
            </div>
          </div>

          {/* Search Bar */}
          {showFilters && (
            <SearchBar onSearch={onSearch} className="mb-4" />
          )}

          {/* Results Summary */}
          <div className="text-sm text-gray-600">
            Found {formatNumber(properties.length)} properties
            {filters.location && ` in ${filters.location}`}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {viewMode === 'map' ? (
          <div className="bg-white rounded-xl shadow-md h-96 flex items-center justify-center">
            <div className="text-center text-gray-600">
              <Map className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Interactive Map View</h3>
              <p>Map integration would show all {properties.length} properties</p>
            </div>
          </div>
        ) : viewMode === 'list' ? (
          <div className="space-y-6">
            {sortedProperties.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => onPropertyView(property)}
              >
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:w-2/3">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{property.title}</h3>
                        <p className="text-gray-600">{property.location}</p>
                      </div>
                      <div className="text-2xl font-bold text-blue-600">
                        ${property.price.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 mb-4 text-gray-600">
                      <span>{property.bedrooms} beds</span>
                      <span>{property.bathrooms} baths</span>
                      <span>{formatNumber(property.squareFeet)} sqft</span>
                    </div>
                    <p className="text-gray-600 line-clamp-2">{property.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onView={onPropertyView}
              />
            ))}
          </div>
        )}

        {properties.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Home className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-600">Try adjusting your search filters to see more results.</p>
          </div>
        )}
      </div>
    </div>
  );
};