import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { caseStudies } from '@/data/caseStudies';
import { filterCaseStudies, getUniqueServiceTypes, getUniqueLocations } from '@/utils/caseStudyUtils';
import CaseStudyCard from '@/components/CaseStudyCard';
import Breadcrumb from '@/components/Breadcrumb';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const CaseStudiesPage = () => {
  const [selectedService, setSelectedService] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');

  const serviceTypes = getUniqueServiceTypes(caseStudies);
  const locations = getUniqueLocations(caseStudies);

  const filteredStudies = useMemo(() => {
    return filterCaseStudies(caseStudies, { serviceType: selectedService, location: selectedLocation });
  }, [selectedService, selectedLocation]);

  return (
    <>
      <Helmet>
        <title>Case Studies | Spray Works Project Showcase</title>
        <meta name="description" content="Explore our case studies showcasing real spray painting projects. See before & after transformations across Cheshire & UK." />
      </Helmet>

      <div className="min-h-screen bg-white pt-24 pb-20">
        
        <section className="bg-gray-50 py-16 border-b border-secondary relative overflow-hidden">
           <div className="container mx-auto px-4 relative z-10 text-center">
             <div className="max-w-max mx-auto mb-8">
               <Breadcrumb paths={[{ label: 'Case Studies', url: '' }]} />
             </div>
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
                  Real Projects, <span className="text-accent">Real Results</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Browse our portfolio of recent transformations. See firsthand how professional spray painting can revitalize any property.
                </p>
             </motion.div>
           </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="bg-gray-50 p-4 rounded-xl border border-secondary flex flex-col md:flex-row items-center gap-4 mb-12 shadow-sm">
            <div className="flex items-center text-gray-700 font-medium mr-4">
              <Filter className="w-5 h-5 mr-2 text-accent" /> Filter Projects:
            </div>
            
            <div className="flex-1 w-full md:w-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Service Type</label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger className="w-full bg-white border-secondary text-primary">
                    <SelectValue placeholder="Select Service" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-secondary text-primary">
                    {serviceTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Location</label>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger className="w-full bg-white border-secondary text-primary">
                    <SelectValue placeholder="Select Location" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-secondary text-primary">
                    {locations.map(loc => (
                      <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="text-gray-600 mb-8 text-sm">
            Showing <span className="text-accent font-bold">{filteredStudies.length}</span> project{filteredStudies.length !== 1 ? 's' : ''}
          </div>

          {filteredStudies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredStudies.map((study) => (
                <CaseStudyCard key={study.id} study={study} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-xl border border-secondary">
              <h3 className="text-2xl font-bold text-primary mb-2">No projects found</h3>
              <p className="text-gray-500">Try adjusting your filters to see more results.</p>
              <button 
                onClick={() => { setSelectedService('All'); setSelectedLocation('All'); }}
                className="mt-6 text-accent hover:text-primary transition-colors underline font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CaseStudiesPage;