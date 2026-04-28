import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Droplet, Home, DoorOpen, Warehouse, Building, Briefcase } from 'lucide-react';

const LocationServices = ({ locationName }) => {
  const services = [
    {
      title: 'UPVC Spraying',
      icon: <Droplet className="w-8 h-8" />,
      description: `Upgrade UPVC frames across ${locationName} with weather-resistant finishes.`,
      link: '/services/upvc',
      glow: 'hover:shadow-[0_0_20px_hsl(var(--primary))]',
      color: 'text-primary'
    },
    {
      title: 'Kitchen Respray',
      icon: <Home className="w-8 h-8" />,
      description: `Revitalize your ${locationName} home's interior for a fraction of replacement costs.`,
      link: '/services/kitchen',
      glow: 'hover:shadow-[0_0_20px_hsl(var(--secondary))]',
      color: 'text-secondary'
    },
    {
      title: 'Garage & Shop Front',
      icon: <DoorOpen className="w-8 h-8" />,
      description: `Boost curb appeal for properties in ${locationName}. Highly durable finish.`,
      link: '/services/garage',
      glow: 'hover:shadow-[0_0_20px_hsl(var(--accent))]',
      color: 'text-accent'
    },
    {
      title: 'Commercial Cladding',
      icon: <Warehouse className="w-8 h-8" />,
      description: `Large-scale industrial solutions for businesses in ${locationName}.`,
      link: '/services/aluminium',
      glow: 'hover:shadow-[0_0_20px_hsl(var(--destructive))]',
      color: 'text-destructive'
    }
  ];

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Services in <span className="text-primary drop-shadow-[0_0_10px_hsl(var(--primary))]">{locationName}</span>
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto rounded-full mb-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`bg-[#0A0A0A] p-8 rounded-xl border border-gray-800 transition-all duration-300 group ${service.glow}`}
            >
              <div className={`${service.color} mb-6 group-hover:scale-110 transition-transform drop-shadow-[0_0_8px_currentColor]`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-white transition-colors">{service.title}</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">{service.description}</p>
              <Link
                to={service.link}
                className={`text-sm font-bold uppercase tracking-wider ${service.color} hover:underline`}
              >
                Explore Service →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocationServices;