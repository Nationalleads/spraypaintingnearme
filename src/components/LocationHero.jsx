import React from 'react';
import { motion } from 'framer-motion';

const LocationHero = ({ location }) => {
  return (
    <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-black mt-20 border-b border-primary/30">
      <div
        className="absolute inset-0 bg-cover bg-center filter grayscale opacity-40 mix-blend-luminosity"
        style={{ backgroundImage: `url('${location.heroImage}')` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
      
      {/* Neon top accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-destructive"></div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-block px-4 py-1 border border-accent/50 rounded-full text-accent text-sm font-bold tracking-widest uppercase mb-6 shadow-[0_0_10px_rgba(57,255,20,0.3)] bg-black/50 backdrop-blur-md"
        >
          {location.region} Coverage
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight text-white"
        >
          Spray Painting in <span className="text-primary drop-shadow-[0_0_20px_hsl(var(--primary))]">{location.name}</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-300 font-light"
        >
          Professional UPVC, kitchen, and commercial spraying services engineered for durability and style.
        </motion.p>
      </div>
    </section>
  );
};

export default LocationHero;