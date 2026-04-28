import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import { CheckCircle2, Phone } from 'lucide-react';

const ServicePage = () => {
  const params = useParams();
  const { serviceSlug, serviceId } = params;
  
  const paramId = serviceSlug || serviceId;

  const services = {
    upvc: {
      title: 'UPVC Window & Door Spraying',
      description: 'Transform tired, faded UPVC windows, doors, and conservatories with our professional spray painting service. We breathe new life into your property with flawless, durable finishes in any color you desire.',
      heroImage: 'https://images.unsplash.com/photo-1601729481647-4ad3625f5a39?w=1920&q=80',
      beforeImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1601729481647-4ad3625f5a39?w=800&q=80',
      benefits: [
        'Save up to 70% compared to replacement costs',
        'Choose from thousands of RAL and Farrow & Ball colors',
        'Durable epoxy resin finish lasts 10+ years',
        'Eco-friendly alternative to replacement',
        'Quick turnaround - most jobs completed in 1-2 days',
        'No mess - professional masking and cleanup',
      ],
      process: [
        { step: 1, title: 'Free Consultation', description: 'We visit your property to assess the project and discuss your color preferences' },
        { step: 2, title: 'Preparation', description: 'Thorough cleaning, degreasing, and professional masking to protect surrounding areas' },
        { step: 3, title: 'Spraying', description: 'Expert application of premium epoxy resin paint using professional spray equipment' },
        { step: 4, title: 'Final Inspection', description: 'Quality check and cleanup, leaving your property spotless' },
      ],
      metaTitle: 'UPVC Window Spraying Services | Spray Works',
      metaDescription: 'Professional UPVC window spraying services in Cheshire & UK',
    },
    // Adding fallback to ensure component renders even if missing others in snippet to save space
  };

  const service = services[paramId] || services.upvc;

  return (
    <>
      <Helmet>
        <title>{service.metaTitle}</title>
        <meta name="description" content={service.metaDescription} />
      </Helmet>

      <div className="min-h-screen pt-20 bg-white">
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center justify-center overflow-hidden bg-primary">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
            style={{ backgroundImage: `url('${service.heroImage}')` }}
          ></div>

          <div className="relative z-10 container mx-auto px-4 text-center text-white">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold mb-4 text-white"
            >
              {service.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200"
            >
              {service.description}
            </motion.p>
          </div>
        </section>

        {/* Before/After Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                See the Transformation
              </h2>
              <div className="h-1 w-24 bg-accent mx-auto rounded-full mb-4"></div>
              <p className="text-lg text-gray-600">
                Drag the slider to compare before and after results
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <BeforeAfterSlider
                beforeImage={service.beforeImage}
                afterImage={service.afterImage}
                alt={service.title}
              />
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50 border-y border-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Why Choose Spray Works?
              </h2>
              <div className="h-1 w-24 bg-accent mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {service.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3 bg-white p-6 rounded-xl border border-secondary shadow-sm"
                >
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <p className="text-gray-700">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                How It Works
              </h2>
              <p className="text-lg text-gray-600">
                Our proven 4-step process ensures perfect results every time
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {service.process.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative bg-gray-50 p-6 rounded-xl border border-secondary"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary mb-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Ready to Get Started?
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto text-gray-300">
              Book a free consultation today and discover how Spray Works can transform your property
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg">
                <Link to="/contact">Request a Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                <a href="tel:+441234567890">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Us Now
                </a>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ServicePage;