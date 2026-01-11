import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale" 
          alt="Barber Shop Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70 bg-gradient-to-t from-dark-900 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <span className="block text-gold-500 tracking-[0.2em] mb-4 text-sm md:text-base font-semibold uppercase animate-fade-in-up">
          Est. 2015
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight animate-fade-in-up delay-100">
          Precision <span className="text-gold-500">&</span> Style
        </h1>
        <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto animate-fade-in-up delay-200">
          Experience the art of traditional grooming with a modern touch. 
          We provide a welcoming environment for everyone.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <a 
            href="#services" 
            className="px-8 py-4 bg-gold-600 text-white font-bold rounded hover:bg-gold-500 transition-all transform hover:scale-105 uppercase tracking-wide"
          >
            View Services
          </a>
          <a 
            href="#contact" 
            className="px-8 py-4 border-2 border-white text-white font-bold rounded hover:bg-white hover:text-dark-900 transition-all transform hover:scale-105 uppercase tracking-wide"
          >
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
};