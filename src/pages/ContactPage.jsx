import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, Building } from 'lucide-react';
import MultiStepContactForm from '@/components/MultiStepContactForm';

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact Spray Works | Free Spray Painting Quote</title>
        <meta name="description" content="Get a free quote for professional spray painting services. Contact Spray Works today for expert solutions in Cheshire & UK." />
      </Helmet>
      
      <div className="min-h-screen bg-white pt-24 pb-20 relative overflow-hidden flex flex-col items-center">
        
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12 relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="text-4xl md:text-6xl font-bold text-primary mb-6"
            >
              Get Your <span className="text-accent">Free Quote</span>
            </motion.h1>
            <div className="h-1 w-24 bg-accent mx-auto rounded-full mb-6"></div>
            <motion.p 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.2 }}
              className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto"
            >
              Tell us about your spray painting project and Spray Works will provide a personalized, no-obligation quote.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.3, duration: 0.5 }}
            className="relative z-10 w-full max-w-5xl mx-auto"
          >
            <MultiStepContactForm />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 w-full relative z-10"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Visit Our <span className="text-accent">Location</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our Manchester headquarters is fully equipped to handle all your professional spray painting inquiries.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-gray-50 p-6 md:p-8 rounded-2xl border border-secondary shadow-sm">
              <div className="lg:col-span-5 space-y-8 flex flex-col justify-center">
                <div>
                  <h3 className="text-2xl font-semibold text-primary mb-6 flex items-center gap-3">
                    <Building className="text-accent w-6 h-6" />
                    Contact Details
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4 group">
                      <div className="w-12 h-12 rounded-xl bg-white border border-secondary flex items-center justify-center shrink-0 group-hover:border-accent transition-all duration-300">
                        <MapPin className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="text-primary font-medium mb-1">Head Office</h4>
                        <p className="text-gray-600 leading-relaxed text-sm">
                          Suite 2A, Millbrook Business Centre,<br />
                          Floats Road, Manchester,<br />
                          M23 9YJ
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 group">
                      <div className="w-12 h-12 rounded-xl bg-white border border-secondary flex items-center justify-center shrink-0 group-hover:border-accent transition-all duration-300">
                        <Phone className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="text-primary font-medium mb-1">Phone</h4>
                        <a href="tel:+441234567890" className="text-gray-600 hover:text-accent transition-colors text-sm">
                          01234 567890
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 group">
                      <div className="w-12 h-12 rounded-xl bg-white border border-secondary flex items-center justify-center shrink-0 group-hover:border-accent transition-all duration-300">
                        <Mail className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="text-primary font-medium mb-1">Email</h4>
                        <a href="mailto:info@spraypaintingnearme.co.uk" className="text-gray-600 hover:text-accent transition-colors text-sm break-all">
                          info@spraypaintingnearme.co.uk
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 h-[400px] lg:h-[500px] rounded-xl overflow-hidden border border-secondary relative group shadow-sm">
                <iframe
                  src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Suite%202A,%20Millbrook%20Business%20Centre,%20Floats%20Road,%20Manchester,%20M23%209YJ+(Spray%20Works)&t=&z=16&ie=UTF8&iwloc=B&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Spray Works Location Map"
                  className="w-full h-full object-cover transition-opacity duration-300"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;