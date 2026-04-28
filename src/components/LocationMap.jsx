import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const LocationMap = ({ location }) => {
  return (
    <section className="py-16 bg-[#050505] border-t border-primary/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-6">
            Serving <span className="text-primary drop-shadow-[0_0_10px_hsl(var(--primary))]">{location.name}</span> & The {location.region}
          </h2>
          <p className="text-lg text-gray-300 mb-6">
            {location.serviceCoverageArea}
          </p>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            We bring our professional spray painting equipment directly to your door, ensuring minimal disruption while delivering factory-grade finishes on-site.
          </p>
          
          <div className="flex items-center justify-center space-x-3 text-accent font-medium bg-[#121212] p-4 rounded-xl border border-accent/30 shadow-[0_0_15px_rgba(57,255,20,0.1)] w-fit mx-auto">
            <MapPin className="w-6 h-6" />
            <span>Mobile teams operating daily across {location.name}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LocationMap;