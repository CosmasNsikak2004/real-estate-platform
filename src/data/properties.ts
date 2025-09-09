import { Property } from '../types';

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Downtown Condo',
    price: 850000,
    location: 'Downtown Seattle, WA',
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1200,
    propertyType: 'condo',
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2290753/pexels-photo-2290753.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    description: 'Stunning modern condo in the heart of downtown Seattle with panoramic city views. Features high-end finishes, floor-to-ceiling windows, and premium appliances.',
    features: ['City Views', 'Modern Kitchen', 'Hardwood Floors', 'In-Unit Laundry', 'Gym Access', 'Concierge'],
    coordinates: { lat: 47.6062, lng: -122.3321 },
    agent: '1',
    status: 'for-sale',
    yearBuilt: 2020,
    floorPlan: 'https://images.pexels.com/photos/8293778/pexels-photo-8293778.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '2',
    title: 'Luxury Family Home',
    price: 1250000,
    location: 'Bellevue, WA',
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2800,
    propertyType: 'house',
    images: [
      'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    description: 'Beautiful family home in prestigious Bellevue neighborhood. Open floor plan perfect for entertaining with gourmet kitchen and spacious backyard.',
    features: ['Gourmet Kitchen', 'Master Suite', 'Backyard', 'Two-Car Garage', 'Fireplace', 'Walk-in Closets'],
    coordinates: { lat: 47.6101, lng: -122.2015 },
    agent: '2',
    status: 'for-sale',
    yearBuilt: 2018,
    lotSize: '0.3 acres',
    floorPlan: 'https://images.pexels.com/photos/8293778/pexels-photo-8293778.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '3',
    title: 'Waterfront Penthouse',
    price: 2100000,
    location: 'Capitol Hill, Seattle, WA',
    bedrooms: 3,
    bathrooms: 3,
    squareFeet: 2200,
    propertyType: 'condo',
    images: [
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1454804/pexels-photo-1454804.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    description: 'Exclusive waterfront penthouse with breathtaking views of Puget Sound. Premium finishes throughout with private terrace and wine storage.',
    features: ['Water Views', 'Private Terrace', 'Wine Storage', 'Smart Home', 'Premium Appliances', 'Valet Parking'],
    coordinates: { lat: 47.6205, lng: -122.3212 },
    agent: '1',
    status: 'for-sale',
    yearBuilt: 2021,
    floorPlan: 'https://images.pexels.com/photos/8293778/pexels-photo-8293778.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '4',
    title: 'Cozy Townhouse',
    price: 650000,
    location: 'Fremont, Seattle, WA',
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1600,
    propertyType: 'townhouse',
    images: [
      'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    description: 'Charming townhouse in vibrant Fremont neighborhood. Recently updated with modern amenities while maintaining original character.',
    features: ['Updated Kitchen', 'Original Hardwood', 'Private Patio', 'Storage', 'Near Transit', 'Pet Friendly'],
    coordinates: { lat: 47.6517, lng: -122.3505 },
    agent: '3',
    status: 'for-sale',
    yearBuilt: 2015,
    lotSize: '0.1 acres',
    floorPlan: 'https://images.pexels.com/photos/8293778/pexels-photo-8293778.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '5',
    title: 'Urban Apartment',
    price: 425000,
    location: 'South Lake Union, Seattle, WA',
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 750,
    propertyType: 'apartment',
    images: [
      'https://images.pexels.com/photos/2030609/pexels-photo-2030609.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1571457/pexels-photo-1571457.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2119714/pexels-photo-2119714.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    description: 'Perfect urban apartment for young professionals. Located in trendy South Lake Union with easy access to tech companies and nightlife.',
    features: ['Modern Design', 'High Ceilings', 'Stainless Steel', 'Rooftop Deck', 'Fitness Center', 'Pet Wash'],
    coordinates: { lat: 47.6205, lng: -122.3370 },
    agent: '2',
    status: 'for-sale',
    yearBuilt: 2019,
    floorPlan: 'https://images.pexels.com/photos/8293778/pexels-photo-8293778.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '6',
    title: 'Suburban Dream Home',
    price: 950000,
    location: 'Redmond, WA',
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2400,
    propertyType: 'house',
    images: [
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1571472/pexels-photo-1571472.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2506988/pexels-photo-2506988.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    description: 'Spacious family home in excellent Redmond schools district. Large backyard perfect for kids and entertaining guests.',
    features: ['Great Schools', 'Large Backyard', 'Updated Kitchen', 'Master Suite', 'Three-Car Garage', 'Deck'],
    coordinates: { lat: 47.6740, lng: -122.1215 },
    agent: '3',
    status: 'for-sale',
    yearBuilt: 2017,
    lotSize: '0.4 acres',
    floorPlan: 'https://images.pexels.com/photos/8293778/pexels-photo-8293778.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];