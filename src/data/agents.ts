import { Agent } from '../types';

export const agents: Agent[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    title: 'Senior Real Estate Agent',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    email: 'sarah.johnson@realestate.com',
    phone: '(206) 555-0123',
    bio: 'With over 12 years of experience in the Seattle real estate market, Sarah specializes in luxury properties and downtown condos. She has consistently been a top performer and is known for her attention to detail and exceptional client service.',
    specialties: ['Luxury Properties', 'Downtown Condos', 'Investment Properties'],
    propertiesSold: 250,
    yearsExperience: 12
  },
  {
    id: '2',
    name: 'Michael Chen',
    title: 'Real Estate Specialist',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    email: 'michael.chen@realestate.com',
    phone: '(206) 555-0124',
    bio: 'Michael brings a unique perspective to real estate with his background in architecture and urban planning. He specializes in helping first-time homebuyers and young professionals find their perfect home in the greater Seattle area.',
    specialties: ['First-Time Buyers', 'Urban Properties', 'Tech Industry Clients'],
    propertiesSold: 180,
    yearsExperience: 8
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    title: 'Family Home Expert',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
    email: 'emily.rodriguez@realestate.com',
    phone: '(206) 555-0125',
    bio: 'Emily is passionate about helping families find their dream homes. With extensive knowledge of school districts and family-friendly neighborhoods, she makes the home buying process smooth and stress-free for her clients.',
    specialties: ['Family Homes', 'School Districts', 'Suburban Properties'],
    propertiesSold: 320,
    yearsExperience: 15
  }
];