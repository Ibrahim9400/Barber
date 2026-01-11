import React from 'react';
import { SERVICES } from '../constants';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-dark-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 text-sm font-bold tracking-widest uppercase mb-2">Our Menu</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white">Services & Pricing</h3>
          <div className="w-24 h-1 bg-gold-600 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="bg-dark-800 p-8 rounded-lg border border-dark-700 hover:border-gold-600 transition-colors group"
            >
              <div className="flex justify-between items-baseline mb-2">
                <h4 className="text-xl font-bold text-white group-hover:text-gold-500 transition-colors">{service.name}</h4>
                <span className="text-gold-500 font-bold text-xl">{service.price}</span>
              </div>
              <div className="w-full border-b border-dark-700 border-dashed mb-4 opacity-30"></div>
              <p className="text-gray-400 mb-2">{service.description}</p>
              <span className="text-xs text-gray-500 uppercase tracking-wider">{service.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};