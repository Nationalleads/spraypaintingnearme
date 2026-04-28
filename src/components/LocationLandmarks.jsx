import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Landmark, Compass } from 'lucide-react';

const LocationLandmarks = ({ location }) => {
  const icons = [Camera, Landmark, Compass];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Discovering {location.name}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {location.uniqueFacts}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {location.localLandmarks.map((landmark, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-gray-50"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {landmark.name}
                </h3>
                <p className="text-gray-600">
                  {landmark.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LocationLandmarks;