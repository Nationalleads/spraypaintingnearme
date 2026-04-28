import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight } from 'lucide-react';
import { locationsWithSlugs } from '@/data/locationsData';
import { 
  getLocationBySlug, 
  getNearbyLocations, 
  generateLocationSchema, 
  generateBreadcrumbSchema, 
  generateAggregateOfferSchema 
} from '@/utils/locationUtils';

import LocationHero from '@/components/LocationHero';
import LocationStats from '@/components/LocationStats';
import LocationServices from '@/components/LocationServices';
import LocationMap from '@/components/LocationMap';
import LocationLandmarks from '@/components/LocationLandmarks';
import LocationCTA from '@/components/LocationCTA';
import MapEmbed from '@/components/MapEmbed';

const LocationPage = () => {
  const { townSlug } = useParams();
  const location = getLocationBySlug(locationsWithSlugs, townSlug);

  if (!location) {
    return <Navigate to="/locations" replace />;
  }

  const nearbyLocations = getNearbyLocations(locationsWithSlugs, location.name);
  
  const schemaLocation = generateLocationSchema(location);
  const schemaBreadcrumbs = generateBreadcrumbSchema(location);
  const schemaOffers = generateAggregateOfferSchema(location);

  const schemaLocalBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Spray Works",
    "description": `Professional spray painting services in ${location.name}.`,
    "areaServed": {
      "@type": "City",
      "name": location.name
    }
  };

  const pageTitle = `${location.name} Spray Painting Services | Spray Works`;
  const metaDescription = `Professional spray painting services in ${location.name}. Contact Spray Works for expert solutions.`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={`UPVC window spraying ${location.name}, Kitchen spray painting ${location.name}, Door spraying ${location.name}, ${location.region} spray painters, Spray Works`} />
        <link rel="canonical" href={window.location.href} />
        
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="article" />
        
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={metaDescription} />
        
        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify(schemaLocation)}</script>
        <script type="application/ld+json">{JSON.stringify(schemaBreadcrumbs)}</script>
        <script type="application/ld+json">{JSON.stringify(schemaOffers)}</script>
        <script type="application/ld+json">{JSON.stringify(schemaLocalBusiness)}</script>
      </Helmet>

      <div className="min-h-screen bg-black">
        <LocationHero location={location} />
        <LocationStats location={location} />
        
        {/* Responsive Google Map Embed - Single source of truth for maps */}
        <MapEmbed 
          locationName={location.name} 
          lat={location.lat} 
          lng={location.lng} 
        />

        <LocationServices locationName={location.name} />
        
        {/* Info section (Map iframe removed to prevent duplicates) */}
        <LocationMap location={location} />
        
        <LocationLandmarks location={location} />
        <LocationCTA locationName={location.name} />

        {/* Nearby Locations Internal Linking */}
        {nearbyLocations.length > 0 && (
          <section className="py-12 bg-[#050505] border-t border-primary/20">
            <div className="container mx-auto px-4">
              <h3 className="text-xl font-bold text-white mb-6 text-center">
                Also Providing Spray Painting Services In
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                {nearbyLocations.map((town) => (
                  <Link
                    key={town.slug}
                    to={`/locations/${town.slug}`}
                    className="inline-flex items-center px-5 py-2.5 bg-[#121212] hover:bg-primary hover:shadow-[0_0_15px_rgba(0,123,255,0.5)] hover:text-white rounded-full transition-all duration-300 border border-primary/30 text-[#F0F0F0] font-medium text-sm group"
                  >
                    {town.name}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
};

export default LocationPage;