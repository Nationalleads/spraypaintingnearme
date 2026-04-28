import React from 'react';
import { motion } from 'framer-motion';

const MapEmbed = ({ locationName, lat, lng }) => {
  if (!lat || !lng) return null;

  const mapUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=13&output=embed`;

  return (
    <section className="py-12 bg-black relative">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full max-w-6xl mx-auto"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Covering <span className="text-primary drop-shadow-[0_0_10px_hsl(var(--primary))]">{locationName}</span> & Surrounding Areas
            </h3>
            <div className="h-1 w-16 bg-primary mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="relative w-full h-[400px] md:h-[450px] lg:h-[500px] rounded-lg overflow-hidden border-[3px] border-[#007BFF] shadow-[0_0_20px_rgba(0,123,255,0.3)] hover:shadow-[0_0_30px_rgba(0,123,255,0.5)] hover:border-[#FF0080] transition-all duration-500 bg-[#121212] group">
            {/* Optional: Add CSS filter to iframe to make it dark mode if desired, but using raw embed as requested */}
            <iframe
              title={`Google Map showing ${locationName} centre`}
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute top-0 left-0 w-full h-full grayscale-[20%] contrast-125 group-hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MapEmbed;