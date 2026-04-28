import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { locationsWithSlugs } from '@/data/locationsData';
import LocationCard from '@/components/LocationCard';
import LocationSearch from '@/components/LocationSearch';
import { MapPin, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Regions = ["All", "South East", "East Midlands", "West Midlands", "Midlands", "North West", "North East", "Yorkshire", "Wales", "Scotland", "Cheshire"];

const LocationsDirectory = () => {
  const [selectedRegion, setSelectedRegion] = useState("All");

  const filteredLocations = useMemo(() => {
    let filtered = locationsWithSlugs;
    if (selectedRegion !== "All") {
      filtered = filtered.filter(loc => loc.region === selectedRegion);
    }
    return filtered.sort((a, b) => a.name.localeCompare(b.name));
  }, [selectedRegion]);

  return (
    <>
      <Helmet>
        <title>Spray Painting Services by Location | Spray Works UK</title>
        <meta name="description" content="Find professional spray painting services in your area. Spray Works covers Cheshire & across the UK" />
      </Helmet>

      <div className="min-h-screen bg-white pt-24 pb-20">
        <section className="relative mb-16 bg-gray-50 py-16 border-b border-secondary">
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center justify-center p-3 bg-white border border-secondary rounded-full mb-8 shadow-sm"
            >
              <MapPin className="w-5 h-5 mr-2 text-accent" />
              <span className="font-bold text-primary tracking-wider uppercase text-sm">National Coverage Network</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-primary mb-6"
            >
              Areas We <span className="text-accent">Cover</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="max-w-2xl mx-auto mb-4"
            >
              <LocationSearch placeholder="Search your town, city, or postcode..." />
            </motion.div>
          </div>
        </section>

        <section className="container mx-auto px-4 mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 bg-gray-50 p-4 rounded-xl border border-secondary">
            <div className="flex items-center text-primary font-medium">
              <Filter className="w-5 h-5 mr-2 text-accent" />
              <span>Filter by Region:</span>
            </div>
            
            <div className="flex flex-wrap gap-2 justify-center md:justify-end flex-1">
              {Regions.filter(region => locationsWithSlugs.some(l => l.region === region) || region === "All").map((region) => (
                <button
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                    selectedRegion === region 
                      ? 'bg-accent text-white border-accent' 
                      : 'bg-white text-gray-600 border-secondary hover:border-accent hover:text-accent'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>
          
          <div className="text-gray-600 mb-6 text-sm font-medium">
            Showing <span className="text-accent">{filteredLocations.length}</span> location{filteredLocations.length !== 1 ? 's' : ''} {selectedRegion !== "All" ? `in ${selectedRegion}` : 'across the UK'}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredLocations.map((location) => (
              <LocationCard key={location.slug} location={location} />
            ))}
          </div>
          
          {filteredLocations.length === 0 && (
            <div className="text-center py-20 bg-gray-50 rounded-xl border border-secondary">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl text-primary font-bold mb-2">No locations found</h3>
              <p className="text-gray-500">Try selecting a different region to see available coverage.</p>
              <Button className="mt-6" onClick={() => setSelectedRegion("All")}>
                View All Locations
              </Button>
            </div>
          )}
        </section>
      </div>
    </>
  );
};

export default LocationsDirectory;