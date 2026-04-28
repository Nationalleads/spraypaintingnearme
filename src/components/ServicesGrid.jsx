import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Home, Droplet, DoorOpen, Warehouse, Building } from 'lucide-react';

const ServicesGrid = ({ locationName }) => {
  const services = [
    {
      title: 'UPVC Window and Door Spraying',
      icon: <Droplet className="w-8 h-8" />,
      description: `Transform faded windows and doors across ${locationName}. Extend lifespan by 10+ years.`,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Kitchen & Bedroom Furniture',
      icon: <Home className="w-8 h-8" />,
      description: `Revitalize your ${locationName} home's interior cabinets for a fraction of replacement costs.`,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'Garage Door & Shop Fronts',
      icon: <DoorOpen className="w-8 h-8" />,
      description: `Boost curb appeal for residential and commercial properties in ${locationName}.`,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Aluminium Cladding & Warehouses',
      icon: <Warehouse className="w-8 h-8" />,
      description: `Large-scale industrial spray solutions for ${locationName} businesses.`,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Fascias, Soffits & Guttering',
      icon: <Building className="w-8 h-8" />,
      description: `Complete the exterior look of your ${locationName} property with matching roofline spraying.`,
      color: 'text-red-500',
      bgColor: 'bg-red-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group"
        >
          <div className={`${service.bgColor} ${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
            {service.icon}
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start">
            <CheckCircle2 className="w-5 h-5 mr-2 mt-1 flex-shrink-0 text-accent" />
            {service.title}
          </h3>
          <p className="text-gray-600">{service.description}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default ServicesGrid;