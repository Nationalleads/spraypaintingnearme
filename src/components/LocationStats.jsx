import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, PiggyBank, Home as HomeIcon, MapPin } from 'lucide-react';
import { formatCurrency } from '@/utils/locationUtils';

const LocationStats = ({ location }) => {
  const stats = [
    {
      title: "Market Avg",
      value: formatCurrency(location.averagePropertyPrice),
      description: "Property Value",
      icon: <TrendingUp className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
      color: "border-primary",
      glow: "hover:shadow-[0_0_20px_hsl(var(--primary))]"
    },
    {
      title: "Improvement",
      value: `${location.homeImprovementPercentage}%`,
      description: "Local Investing",
      icon: <HomeIcon className="w-8 h-8 text-accent group-hover:text-black transition-colors" />,
      color: "border-accent",
      glow: "hover:shadow-[0_0_20px_hsl(var(--accent))]"
    },
    {
      title: "Cost Saved",
      value: "Up to 70%",
      description: "Vs Replacement",
      icon: <PiggyBank className="w-8 h-8 text-secondary group-hover:text-black transition-colors" />,
      color: "border-secondary",
      glow: "hover:shadow-[0_0_20px_hsl(var(--secondary))]"
    },
    {
      title: "Service Area",
      value: "15 Miles",
      description: "Mobile Coverage",
      icon: <MapPin className="w-8 h-8 text-destructive group-hover:text-white transition-colors" />,
      color: "border-destructive",
      glow: "hover:shadow-[0_0_20px_hsl(var(--destructive))]"
    }
  ];

  return (
    <section className="py-16 bg-[#050505] border-b border-primary/20 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-12 max-w-3xl text-center mx-auto">
           <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Insights for <span className="text-accent">{location.name}</span>
          </h2>
          <p className="text-gray-400 text-lg">
            {location.uniqueParagraph}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-6 rounded-xl bg-[#121212] border border-gray-800 hover:${stat.color} transition-all duration-300 group ${stat.glow} flex flex-col items-center text-center`}
            >
              <div className="mb-4 p-3 rounded-full bg-[#0A0A0A] border border-gray-800 group-hover:bg-opacity-20 group-hover:border-opacity-0 transition-all">
                {stat.icon}
              </div>
              <h4 className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">{stat.title}</h4>
              <p className="text-3xl font-black text-white mb-1 drop-shadow-[0_0_5px_rgba(255,255,255,0.2)]">{stat.value}</p>
              <p className="text-xs text-gray-400 uppercase tracking-widest">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocationStats;