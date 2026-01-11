import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-dark-800 border-t border-dark-700">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="w-full lg:w-1/3 space-y-8">
            <div>
              <h2 className="text-gold-500 text-sm font-bold tracking-widest uppercase mb-2">Visit Us</h2>
              <h3 className="text-4xl font-serif text-white mb-6">Contact & Info</h3>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold-500 shrink-0 mt-1" />
                <div>
                  <h5 className="text-white font-bold mb-1">Location</h5>
                  <p className="text-gray-400">{BUSINESS_INFO.address}</p>
                  <a href={BUSINESS_INFO.mapLink} target="_blank" rel="noopener noreferrer" className="text-gold-500 text-sm underline mt-1 block">
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-gold-500 shrink-0 mt-1" />
                <div>
                  <h5 className="text-white font-bold mb-1">Phone</h5>
                  <p className="text-gray-400">{BUSINESS_INFO.phone}</p>
                  <p className="text-xs text-gray-500 mt-1">Call for appointments</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="text-gold-500 shrink-0 mt-1" />
                <div>
                  <h5 className="text-white font-bold mb-1">Working Hours</h5>
                  <ul className="text-gray-400 space-y-1">
                    <li className="flex justify-between w-48"><span>Mon - Fri:</span> <span>{BUSINESS_INFO.hours.weekdays}</span></li>
                    <li className="flex justify-between w-48"><span>Saturday:</span> <span>{BUSINESS_INFO.hours.saturday}</span></li>
                    <li className="flex justify-between w-48"><span>Sunday:</span> <span>{BUSINESS_INFO.hours.sunday}</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-2/3">
             <div className="w-full h-96 bg-dark-700 rounded-lg overflow-hidden shadow-2xl border border-dark-600">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968459436!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1622207436045!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{border:0}} 
                  loading="lazy" 
                  title="Barber Shop Location"
                  aria-label="Google Map showing barber shop location"
                ></iframe>
                {/* Note: In a production app, the 'src' above would be dynamically generated from the place ID or correct Embed API key coordinates matching the provided link. Using a generic placeholder for the layout. */}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};