import React from 'react';
import { Navbar } from './components/Layout/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Amenities } from './components/Amenities';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { LoadingScreen } from './components/LoadingScreen';
import { FloatingActions } from './components/FloatingActions';
import { Scissors } from 'lucide-react';

const Footer: React.FC = () => (
  <footer className="bg-dark-900 py-8 border-t border-dark-700">
    <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
      <div className="flex items-center gap-2 mb-4 md:mb-0">
         <Scissors className="text-gold-600" size={18} />
         <span className="text-gray-400 font-serif">Classic Cuts Barber Shop</span>
      </div>
      <p className="text-gray-600 text-sm">
        &copy; {new Date().getFullYear()} Classic Cuts. All rights reserved.
      </p>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-900 text-gray-100 font-sans selection:bg-gold-500 selection:text-white">
      <LoadingScreen />
      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <Amenities />
        <Reviews />
        <Contact />
      </main>

      <FloatingActions />
      <Footer />
    </div>
  );
};

export default App;