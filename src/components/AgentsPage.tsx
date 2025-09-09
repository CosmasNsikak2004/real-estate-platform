import React from 'react';
import { Phone, Mail, Award, Home, Clock, Star } from 'lucide-react';
import { agents } from '../data/agents';
import { formatNumber } from '../utils/formatters';

export const AgentsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Meet Our Expert Agents
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our experienced real estate professionals are here to help you find your dream home
            or sell your property with confidence and expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Agent Photo */}
              <div className="relative">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-white rounded-full p-2 shadow-lg">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                </div>
              </div>

              {/* Agent Info */}
              <div className="p-6">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{agent.name}</h3>
                  <p className="text-blue-600 font-medium">{agent.title}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="flex justify-center mb-2">
                      <Home className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {formatNumber(agent.propertiesSold)}
                    </div>
                    <div className="text-xs text-gray-600">Sold</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex justify-center mb-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{agent.yearsExperience}</div>
                    <div className="text-xs text-gray-600">Years</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex justify-center mb-2">
                      <Award className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">5.0</div>
                    <div className="text-xs text-gray-600">Rating</div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-gray-600 text-sm mb-6 line-clamp-3">
                  {agent.bio}
                </p>

                {/* Specialties */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Specialties</h4>
                  <div className="flex flex-wrap gap-2">
                    {agent.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact */}
                <div className="space-y-3">
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex items-center justify-center w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call {agent.phone}
                  </a>
                  
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex items-center justify-center w-full border border-blue-600 text-blue-600 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Send Email
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact one of our expert agents today and let us help you navigate the real estate market
            with confidence and success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors">
              Schedule Consultation
            </button>
            <button className="border border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};