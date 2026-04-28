export const createSlug = (name) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
};

export const getLocationBySlug = (locations, slug) => {
  return locations.find((loc) => loc.slug === slug);
};

export const getNearbyLocations = (locations, currentTownName) => {
  const current = locations.find((loc) => loc.name === currentTownName);
  if (!current || !current.nearbyTowns) return [];
  
  return current.nearbyTowns
    .map((townName) => locations.find((loc) => loc.name === townName))
    .filter(Boolean);
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const generateLocationSchema = (location) => {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "name": `Cheshire Spray Painting - ${location.name}`,
    "image": location.heroImage,
    "telephone": "+441234567890",
    "email": "info@cheshirespray.co.uk",
    "url": `https://cheshirespraypainting.co.uk/locations/${location.slug}`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": location.name,
      "addressRegion": location.region,
      "addressCountry": "UK"
    },
    "areaServed": {
      "@type": "City",
      "name": location.name
    },
    "priceRange": "££"
  };
};

export const generateBreadcrumbSchema = (location) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://cheshirespraypainting.co.uk/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Locations",
        "item": "https://cheshirespraypainting.co.uk/locations"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": location.name,
        "item": `https://cheshirespraypainting.co.uk/locations/${location.slug}`
      }
    ]
  };
};

export const generateAggregateOfferSchema = (location) => {
  return {
    "@context": "https://schema.org",
    "@type": "AggregateOffer",
    "itemOffered": {
      "@type": "Service",
      "name": `Spray Painting Services in ${location.name}`
    },
    "priceCurrency": "GBP",
    "lowPrice": "150",
    "highPrice": "2500",
    "offerCount": "6"
  };
};