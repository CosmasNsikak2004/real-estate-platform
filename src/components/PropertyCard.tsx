import React from 'react';
import { Bed, Bath, Square, MapPin, Eye } from 'lucide-react';
import { Property } from '../types';
import { formatPrice, formatNumber } from '../utils/formatters';

interface PropertyCardProps {
  property: Property;
  onView: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onView }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer group">
      <div className="relative" onClick={() => onView(property)}>
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4">
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium capitalize">
            {property.status.replace('-', ' ')}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-full p-2 shadow-lg">
          <Eye className="h-5 w-5 text-blue-600" />
        </div>
      </div>
      
      <div className="p-6" onClick={() => onView(property)}>
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
            {property.title}
          </h3>
          <div className="text-2xl font-bold text-blue-600">
            {formatPrice(property.price)}
          </div>
        </div>
        
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>
        
        <div className="flex items-center justify-between text-gray-700 mb-4">
          <div className="flex items-center">
            <Bed className="h-4 w-4 mr-1" />
            <span className="text-sm mr-4">{property.bedrooms} bed</span>
          </div>
          <div className="flex items-center">
            <Bath className="h-4 w-4 mr-1" />
            <span className="text-sm mr-4">{property.bathrooms} bath</span>
          </div>
          <div className="flex items-center">
            <Square className="h-4 w-4 mr-1" />
            <span className="text-sm">{formatNumber(property.squareFeet)} sqft</span>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm line-clamp-2">
          {property.description}
        </p>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onView(property);
          }}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          View Details
        </button>
      </div>
    </div>
  );
};