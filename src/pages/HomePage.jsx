import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Droplet, Home, Warehouse, DoorOpen, CheckCircle2, Star, Palette, Leaf } from 'lucide-react';

const HomePage = () => {
  const schemaOrgJSONLD = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Spray Works",
    "image": "https://horizons-cdn.hostinger.com/a1dcaf2d-73a6-4a72-a4c4-3902cc7454b8/a0750ad7821e32579222a4fee7d7c78d.png",
    "description": "Professional spray painting services in Cheshire & UK. UPVC windows, doors, furniture, garage doors & more.",
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "Cheshire",
      "addressCountry": "UK"
    },
    "email": "info@spraypaintingnearme.co.uk",
    "url": "https://sprayworks.co.uk"
  };

  const services = [
    {
      icon: <Droplet className="w-8 h-8" />,
      title: 'UPVC Spraying',
      description: 'Transform tired UPVC windows, doors, and conservatories with premium finishes.',
      link: '/services/upvc',
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: 'Kitchen Spraying',
      description: 'Revitalize kitchen cabinets and bedroom furniture at a fraction of replacement costs.',
      link: '/services/kitchen',
    },
    {
      icon: <DoorOpen className="w-8 h-8" />,
      title: 'Garage Doors',
      description: 'Enhance curb appeal with our expert garage door and shop front spray painting.',
      link: '/services/garage',
    },
    {
      icon: <Warehouse className="w-8 h-8" />,
      title: 'Commercial Spraying',
      description: 'Large-scale commercial and industrial spray painting for cladding and warehouses.',
      link: '/services/aluminium',
    },
  ];

  const features = [
    {
      icon: <CheckCircle2 className="w-10 h-10" />,
      title: 'Durable Epoxy Paints',
      description: 'Premium epoxy resin-based paints that withstand weather and UV rays.',
    },
    {
      icon: <Palette className="w-10 h-10" />,
      title: 'Custom Color Match',
      description: 'Choose from thousands of colors. We perfectly match any shade you desire.',
    },
    {
      icon: <Leaf className="w-10 h-10" />,
      title: 'Eco-Friendly',
      description: 'Reduce waste compared to replacement and utilizing low-VOC paints.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Spray Works | Professional Spray Painting Services in Cheshire & UK</title>
        <meta name="description" content="Professional spray painting services in Cheshire & UK. UPVC windows, doors, furniture, garage doors & more. Expert solutions for residential & commercial." />
        <meta name="keywords" content="spray painting, spray painting services, Cheshire, UK, UPVC, professional, doors, furniture" />
        <link rel="canonical" href={window.location.href} />
        
        <script type="application/ld+json">
          {JSON.stringify(schemaOrgJSONLD)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-gray-100">
          <div
            className="absolute inset-0 bg-cover bg-no-repeat transition-transform duration-1000 scale-105 bg-center"
            style={{ 
              backgroundImage: `url('https://horizons-cdn.hostinger.com/a1dcaf2d-73a6-4a72-a4c4-3902cc7454b8/a0750ad7821e32579222a4fee7d7c78d.png')` 
            }}
          ></div>
          
          <div className="relative z-10 container mx-auto px-4 text-left md:text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]"
            >
              Professional Spray <br className="hidden md:block" />
              <span className="text-accent drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">Painting Solutions</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-2xl mb-10 max-w-3xl md:mx-auto text-gray-800 font-medium bg-white/80 backdrop-blur-sm p-4 md:p-6 rounded-lg shadow-lg"
            >
              We bring factory-grade finishes directly to your doorstep. Transform your UPVC, kitchen, or commercial property at a fraction of replacement costs.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 md:justify-center"
            >
              <Button asChild size="lg" className="shadow-xl">
                <Link to="/contact">Get a Free Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white hover:text-primary shadow-xl">
                <Link to="/gallery">View Our Work</Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Elite Spray Solutions
              </h2>
              <div className="h-1 w-24 bg-accent mx-auto rounded-full mb-4"></div>
              <p className="text-gray-600 max-w-2xl mx-auto">
                High-performance coatings for residential and commercial assets
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-8 border border-secondary shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="mb-6 text-accent group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <Link
                    to={service.link}
                    className="inline-flex items-center font-semibold text-accent hover:underline"
                  >
                    Learn More →
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Why Property Owners Choose Us</h2>
              <div className="h-1 w-24 bg-accent mx-auto rounded-full mb-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 p-8 rounded-xl border border-secondary text-center"
                >
                  <div className="text-accent mb-6 flex justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-primary text-white text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Upgrade?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Get a free, no-obligation quote today and discover how affordable professional spray painting can be.
            </p>
            <Button asChild size="lg" className="px-12 py-6 text-lg">
              <Link to="/contact">Contact Us Today</Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;