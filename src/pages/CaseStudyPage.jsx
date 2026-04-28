import React, { useState, useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Clock, Star, CheckCircle2, Maximize2 } from 'lucide-react';
import { caseStudies } from '@/data/caseStudies';
import { getCaseStudyBySlug, getRelatedCaseStudies } from '@/utils/caseStudyUtils';
import Breadcrumb from '@/components/Breadcrumb';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import RelatedCaseStudies from '@/components/RelatedCaseStudies';
import ImageLightbox from '@/components/ImageLightbox';
import { Button } from '@/components/ui/button';

const CaseStudyPage = () => {
  const { slug } = useParams();
  const study = getCaseStudyBySlug(caseStudies, slug);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState('');

  // Scroll to top when slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!study) {
    return <Navigate to="/case-studies" replace />;
  }

  const relatedStudies = getRelatedCaseStudies(caseStudies, study.id, 3);
  const currentUrl = window.location.href;

  const openLightbox = (imgSrc) => {
    setLightboxImg(imgSrc);
    setLightboxOpen(true);
  };

  // Descriptive alt text for specific case studies
  const getAltText = (pairTitle) => {
    if (study.slug === 'commercial-shop-front-renovation') {
      return "Before and after comparison of Manchester Commercial Shop Front Renovation - left side shows old red brick storefront with Greg's Hardware signage, right side shows modern dark storefront with The Tech Hub Smart Solutions signage";
    }
    if (study.slug === 'kitchen-cabinet-makeover-liverpool') {
      return "Before and after comparison of kitchen cabinet makeover - left side shows dated kitchen with dark wood cabinets, beige tile backsplash, and brown countertops, right side shows modern bright kitchen with light grey cabinets, white subway tile backsplash, white countertops, and wooden flooring";
    }
    if (study.slug === 'garage-door-transformation-stockport') {
      return "Before and after comparison of Stockport garage door transformation - old weathered grey door replaced with modern navy blue door";
    }
    if (study.slug === 'furniture-spraying-project-warrington') {
      return "Before and after comparison of Warrington Bedroom Furniture Spraying - A Stunning Transformation. Breathe new life into cherished pine pieces with a soft 'Pigeon Green' satin finish";
    }
    if (study.slug === 'aluminium-cladding-refresh-salford') {
      return "Before and after comparison of Industrial Aluminium Cladding Refresh in Salford - industrial warehouse exterior restored with fresh protective coating";
    }
    return pairTitle;
  };

  return (
    <>
      <Helmet>
        <title>{`${study.title} | Spray Works Case Study`}</title>
        <meta name="description" content={study.description} />
        <link rel="canonical" href={currentUrl} />
        
        <meta property="og:title" content={study.title} />
        <meta property="og:description" content={study.description} />
        <meta property="og:image" content={study.imagePairs[0]?.after} />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:type" content="article" />
      </Helmet>

      <div className="min-h-screen bg-black pt-24 pb-20">
        
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-8">
            <Breadcrumb paths={[
              { label: 'Case Studies', url: '/case-studies' },
              { label: study.title, url: '' }
            ]} />
          </div>

          <Link to="/case-studies" className="inline-flex items-center text-gray-400 hover:text-primary transition-colors mb-8 text-sm font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to all projects
          </Link>

          {/* Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="bg-primary/20 text-primary border border-primary/30 text-sm font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                {study.serviceType}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {study.title}
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-3xl leading-relaxed">
              {study.description}
            </p>

            <div className="flex flex-wrap gap-8 py-6 border-y border-gray-800">
              <div className="flex items-center text-gray-300">
                <MapPin className="w-5 h-5 mr-3 text-accent" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Location</p>
                  <p className="font-semibold">{study.location}</p>
                </div>
              </div>
              <div className="flex items-center text-gray-300">
                <Calendar className="w-5 h-5 mr-3 text-primary" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Date</p>
                  <p className="font-semibold">{study.projectDate}</p>
                </div>
              </div>
              <div className="flex items-center text-gray-300">
                <Clock className="w-5 h-5 mr-3 text-secondary" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Duration</p>
                  <p className="font-semibold">{study.duration}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Gallery */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
            className="mb-16 bg-[#121212] p-4 md:p-6 rounded-2xl border border-gray-800"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              Visual Transformation
              <span className="ml-4 text-sm font-normal text-gray-500 hidden sm:inline">(Drag slider to compare)</span>
            </h2>
            
            <div className="space-y-12">
              {study.imagePairs.map((pair, index) => (
                <div key={index} className="relative group">
                  <h3 className="text-lg text-gray-300 mb-3">{pair.title}</h3>
                  <div className="relative rounded-xl overflow-hidden shadow-2xl">
                    <BeforeAfterSlider 
                      beforeImage={pair.before} 
                      afterImage={pair.after} 
                      alt={getAltText(pair.title)} 
                    />
                    
                    {/* View Fullscreen button for After image */}
                    <button 
                      onClick={() => openLightbox(pair.after)}
                      className="absolute top-4 right-4 md:right-24 z-30 bg-black/60 hover:bg-black/90 text-white p-2 rounded-lg backdrop-blur flex items-center transition-all opacity-0 group-hover:opacity-100"
                      title="View full result"
                    >
                      <Maximize2 className="w-4 h-4 mr-2" /> <span className="text-xs font-semibold">Enlarge</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h3 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-gray-800">The Challenge</h3>
              <p className="text-gray-300 leading-relaxed bg-[#0A0A0A] p-6 rounded-xl border border-gray-800">
                {study.challenge}
              </p>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h3 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-gray-800">The Solution</h3>
              <p className="text-gray-300 leading-relaxed bg-[#0A0A0A] p-6 rounded-xl border border-gray-800">
                {study.solution}
              </p>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="md:col-span-2">
              <div className="bg-gradient-to-r from-[#121212] to-[#0A0A0A] p-8 rounded-2xl border border-primary/20">
                <h3 className="text-2xl font-bold text-white mb-4">Results & Materials</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-primary font-semibold mb-2">Outcome</h4>
                    <p className="text-gray-300">{study.results}</p>
                  </div>
                  <div>
                    <h4 className="text-secondary font-semibold mb-2">Materials Used</h4>
                    <ul className="space-y-2">
                      {study.materialsUsed.split(', ').map((material, i) => (
                        <li key={i} className="flex items-start text-gray-300">
                          <CheckCircle2 className="w-5 h-5 mr-2 text-accent shrink-0" />
                          <span>{material}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Testimonial */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="mb-16 bg-[#121212] p-8 md:p-12 rounded-3xl border border-accent/30 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full pointer-events-none"></div>
            
            <div className="flex justify-center mb-6">
              {[...Array(study.clientRating)].map((_, i) => (
                <Star key={i} className="w-8 h-8 text-yellow-500 fill-yellow-500 mx-1" />
              ))}
            </div>
            
            <blockquote className="text-2xl md:text-3xl font-medium text-white italic mb-8 leading-snug">
              "{study.clientTestimonial}"
            </blockquote>
            
            <div>
              <p className="text-lg font-bold text-white">{study.clientName}</p>
              <p className="text-gray-400">{study.clientRole}</p>
            </div>
          </motion.div>

          {/* CTA */}
          <div className="text-center py-12 border-t border-gray-800">
            <h3 className="text-3xl font-bold text-white mb-6">Want similar results for your property?</h3>
            <Button asChild size="lg" className="text-lg px-10 py-6 h-auto font-bold bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(0,123,255,0.4)]">
              <Link to="/contact">Get Your Free Quote</Link>
            </Button>
          </div>

          <RelatedCaseStudies caseStudies={relatedStudies} />

        </div>
      </div>

      <ImageLightbox 
        isOpen={lightboxOpen} 
        imageSrc={lightboxImg} 
        altText={getAltText("Enlarged result")} 
        onClose={() => setLightboxOpen(false)} 
      />
    </>
  );
};

export default CaseStudyPage;