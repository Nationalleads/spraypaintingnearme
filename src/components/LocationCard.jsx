import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, TrendingUp, ArrowRight, Layers } from 'lucide-react';
import { formatCurrency } from '@/utils/locationUtils';
import { Button } from '@/components/ui/button';

const LocationCard = ({ location }) => {
  if (!location) return null;

  const heroImage = location?.heroImage || 'https://images.unsplash.com/photo-1627476743208-a500b16efee0?w=1920&q=80';
  const price = location?.averagePropertyPrice || 0;
  const serviceCount = location?.services?.length || 0;
  
  const descriptionPreview = location?.uniqueParagraph 
    ? `${location.uniqueParagraph.substring(0, 80)}...` 
    : 'Professional spray painting services available in this area.';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl border border-secondary hover:border-accent hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col group h-full"
    >
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-all duration-500"></div>
        <img
          src={heroImage}
          alt={location?.name || 'Location'}
          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent flex items-end p-6 z-20">
          <h3 className="text-2xl font-bold text-white flex items-center group-hover:text-accent transition-colors duration-300">
            <MapPin className="w-5 h-5 mr-2 text-accent" />
            {location?.name || 'Unknown Location'}
          </h3>
        </div>
      </div>
      
      <div className="p-6 flex-grow flex flex-col">
        <div className="mb-4 flex-grow">
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{descriptionPreview}</p>
          <div className="flex items-center text-xs text-primary mb-1 font-medium">
            <Layers className="w-4 h-4 mr-1 text-accent" />
            <span>{serviceCount} Services Available</span>
          </div>
        </div>
        
        <div className="mb-6 flex items-center justify-between p-3 bg-gray-50 border border-secondary rounded-lg">
          <div>
            <p className="text-xs text-gray-500">Avg. Property Price</p>
            <p className="font-semibold text-primary">{formatCurrency(price)}</p>
          </div>
          <TrendingUp className="w-5 h-5 text-accent" />
        </div>
        
        <div className="mt-auto">
          {location?.slug && (
            <Button asChild variant="outline" className="w-full justify-between">
              <Link to={`/locations/${location.slug}`}>
                View Services
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default LocationCard;