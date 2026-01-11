import React from 'react';
import { AMENITIES } from '../constants';

export const Amenities: React.FC = () => {
  return (
    <section id="amenities" className="py-20 bg-dark-800 border-t border-dark-700">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto">
          
          <div className="w-full md:w-1/2">
             <div className="relative rounded-lg overflow-hidden border-4 border-gold-600/20 shadow-xl">
               <img 
                 src="https://picsum.photos/800/600?grayscale" 
                 alt="Accessible Entrance" 
                 className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute bottom-0 left-0 bg-gold-600 text-white px-4 py-2 font-bold text-sm">
                 WELCOMING ALL
               </div>
             </div>
          </div>

          <div className="w-full md:w-1/2">
            <h2 className="text-gold-500 text-sm font-bold tracking-widest uppercase mb-2">Comfort & Access</h2>
            <h3 className="text-3xl md:text-4xl font-serif text-white mb-6">Accessibility Features</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              We believe great grooming should be accessible to everyone. Our shop is designed with inclusivity in mind, 
              ensuring a comfortable experience for all our clients, including those with mobility needs and families with young children.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {AMENITIES.map((item) => (
                <div key={item.id} className="flex items-start gap-4">
                  <div className="p-3 bg-dark-700 rounded-full text-gold-500 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h5 className="text-white font-bold mb-1">{item.name}</h5>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};