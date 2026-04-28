import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const LocationCTA = ({ locationName }) => {
  return (
    <section className="py-24 bg-black relative overflow-hidden border-t border-primary/30">
      {/* Neon Grid & Glow Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,123,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,123,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-black to-black"></div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-[#0A0A0A]/80 backdrop-blur-sm p-10 md:p-16 rounded-3xl border border-primary/50 shadow-[0_0_40px_rgba(0,123,255,0.15)]"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Refresh Your Home in <br className="hidden md:block" />
            <span className="text-accent drop-shadow-[0_0_15px_hsl(var(--accent))]">{locationName}?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join hundreds of satisfied homeowners who have transformed their properties with our premium spray painting services. Flawless results, fast turnaround.
          </p>
          
          <Button
            asChild
            size="lg"
            className="text-lg px-12 py-7 h-auto font-black tracking-wide uppercase shadow-[0_0_20px_hsl(var(--secondary))]"
          >
            <Link to={`/contact?location=${encodeURIComponent(locationName)}`}>
              Get a Free Quote Now
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default LocationCTA;