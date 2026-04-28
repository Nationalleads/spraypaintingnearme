import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

const GalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  // Refactored to a unified array to allow items to belong to multiple categories
  // without duplicating them in the "All" view.
  const portfolioItems = [
    { 
      categories: ['upvc'],
      singleImage: 'https://horizons-cdn.hostinger.com/a1dcaf2d-73a6-4a72-a4c4-3902cc7454b8/8d7381bc88ef2f07ffa2131c30516492.png', 
      title: 'UPVC Windows', 
      description: 'Stunning transformation of domestic UPVC windows from standard white to a contemporary sage green finish.',
      alt: 'Before and after UPVC window transformation from white frames to modern anthracite grey'
    },
    { 
      categories: ['bedroom'],
      singleImage: 'https://horizons-cdn.hostinger.com/a1dcaf2d-73a6-4a72-a4c4-3902cc7454b8/c87ad00b9dc2ec161323ac0d95aac6dd.png', 
      title: 'Bedroom Respray', 
      description: 'Stunning transformation of domestic bedroom wardrobes from white to sage green',
      alt: 'Before and after bedroom wardrobe transformation - white to sage green'
    },
    { 
      categories: ['kitchen'],
      singleImage: 'https://horizons-cdn.hostinger.com/a1dcaf2d-73a6-4a72-a4c4-3902cc7454b8/55cadc247d1c5bb5c76f7e1eb99efe8b.png', 
      title: 'Modern Kitchen', 
      description: 'Elegant kitchen cabinetry transformation showing a transition from dated dark wood to a bright cream/off-white painted finish.',
      alt: 'Before and after kitchen transformation from dark wood cabinets to modern cream off-white painted cabinetry'
    },
    {
      categories: ['kitchen'],
      singleImage: 'https://horizons-cdn.hostinger.com/a1dcaf2d-73a6-4a72-a4c4-3902cc7454b8/b53f01262cec6b2b402b6ffc39baccba.png',
      title: 'Kitchen Respray',
      description: 'Stunning transformation of kitchen cabinetry from dark burgundy to soft grey',
      alt: 'Before and after kitchen cabinetry transformation from dark burgundy to soft grey'
    },
    { 
      categories: ['bedroom'],
      singleImage: 'https://horizons-cdn.hostinger.com/a1dcaf2d-73a6-4a72-a4c4-3902cc7454b8/7a4331d6d89a72d34c4e0886b4ff58a9.png', 
      title: 'Bedroom Furniture Transformation', 
      description: 'High-quality transformation of bedroom furniture from a natural wood finish to a sleek, modern white painted style.',
      alt: 'Before and after bedroom furniture transformation from natural wood to modern white painted finish'
    },
    {
      categories: ['garage', 'aluminium'],
      singleImage: 'https://horizons-cdn.hostinger.com/a1dcaf2d-73a6-4a72-a4c4-3902cc7454b8/6ffeef29d9f36d332d16bad64be7ee92.png',
      title: 'Aluminium Garage Doors Transformation',
      description: 'Modern upgrade from an original light colored garage door with white trim to a new dark grey (anthracite) door with matching trim, creating a sleek aesthetic.',
      alt: 'Before and after aluminium garage door transformation from light color to dark grey anthracite'
    }
  ];

  const currentProjects = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.categories.includes(activeCategory));

  const tabCategories = ['all', 'upvc', 'kitchen', 'bedroom', 'garage', 'aluminium'];

  return (
    <>
      <Helmet>
        <title>Spray Painting Gallery | Spray Works Portfolio</title>
        <meta name="description" content="View our professional spray painting gallery showcasing transformations in Cheshire & UK" />
      </Helmet>

      <div className="min-h-screen bg-white pt-24 pb-20">
        <div className="container mx-auto px-4 text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-primary mb-6"
          >
            Spray Works <span className="text-accent">Portfolio</span>
          </motion.h1>
          <div className="h-1 w-24 bg-accent mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Witness the striking contrast of our professional spray painting transformations.</p>
        </div>

        <div className="container mx-auto px-4">
          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-center mb-12 overflow-x-auto pb-4">
              <TabsList className="bg-gray-50 border border-secondary p-1 flex space-x-2 rounded-xl h-auto flex-wrap justify-center gap-y-2">
                {tabCategories.map(cat => (
                  <TabsTrigger
                    key={cat} value={cat} onClick={() => setActiveCategory(cat)}
                    className="capitalize text-gray-600 data-[state=active]:bg-accent data-[state=active]:text-white transition-all rounded-lg px-6 py-2"
                  >
                    {cat === 'all' ? 'All' : cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <TabsContent value={activeCategory} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {currentProjects.length > 0 ? (
                  currentProjects.map((project, index) => (
                    <motion.div
                      key={`${project.title}-${index}`}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-xl border border-secondary overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 group"
                    >
                      <div className="p-1">
                        <div className="flex w-full h-[400px] md:h-[500px] overflow-hidden rounded-xl border border-secondary bg-gray-100">
                          {project.singleImage ? (
                            <img 
                              src={project.singleImage} 
                              alt={project.alt || project.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <>
                              <img 
                                src={project.before} 
                                alt={`${project.title} - Before transformation`}
                                className="w-1/2 h-full object-cover border-r border-secondary"
                                loading="lazy"
                              />
                              <img 
                                src={project.after} 
                                alt={project.alt || `${project.title} - After transformation`}
                                className="w-1/2 h-full object-cover"
                                loading="lazy"
                              />
                            </>
                          )}
                        </div>
                      </div>
                      <div className="p-6 bg-gray-50 border-t border-secondary">
                        <h3 className="text-2xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                        <p className="text-gray-600">{project.description}</p>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center">
                    <p className="text-gray-500 text-lg">No projects found in this category yet.</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="container mx-auto px-4 text-center mt-24">
           <Button asChild size="lg">
              <Link to="/contact">Ready for your transformation?</Link>
            </Button>
        </div>
      </div>
    </>
  );
};

export default GalleryPage;