import React, { useEffect, useState } from 'react';
import { Scissors } from 'lucide-react';

export const LoadingScreen: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-900 transition-opacity duration-700 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className="relative">
        <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-700 h-24 w-24 mb-4"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -mt-2">
           <Scissors className="text-gold-500 w-8 h-8" />
        </div>
      </div>
      <h2 className="text-xl font-serif text-gold-500 tracking-widest mt-4">CLASSIC CUTS</h2>
    </div>
  );
};