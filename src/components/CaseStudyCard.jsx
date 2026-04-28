import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CaseStudyCard = ({ study }) => {
  const thumbnailUrl = study.imagePairs[0]?.after || study.imagePairs[0]?.before;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl overflow-hidden border border-secondary hover:border-accent hover:shadow-md transition-all duration-300 flex flex-col group"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={thumbnailUrl} 
          alt={`${study.title} Result`} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-80"></div>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
           <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wide shadow-sm">
            {study.serviceType}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow bg-white">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <MapPin className="w-4 h-4 mr-1 text-accent" />
          {study.location}
        </div>
        
        <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2">
          {study.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">
          {study.description}
        </p>
        
        <Button asChild variant="outline" className="w-full mt-auto">
          <Link to={`/case-studies/${study.slug}`}>View Case Study</Link>
        </Button>
      </div>
    </motion.div>
  );
};

export default CaseStudyCard;