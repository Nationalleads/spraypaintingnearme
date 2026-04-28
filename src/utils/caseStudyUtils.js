export const getCaseStudyBySlug = (caseStudies, slug) => {
  return caseStudies.find((cs) => cs.slug === slug);
};

export const getRelatedCaseStudies = (caseStudies, currentId, limit = 3) => {
  const currentCase = caseStudies.find(c => c.id === currentId);
  if (!currentCase) return [];
  
  return caseStudies
    .filter((cs) => cs.id !== currentId && cs.serviceType === currentCase.serviceType)
    .slice(0, limit);
};

export const filterCaseStudies = (caseStudies, { serviceType, location }) => {
  return caseStudies.filter((cs) => {
    const matchService = !serviceType || serviceType === 'All' || cs.serviceType === serviceType;
    const matchLocation = !location || location === 'All' || cs.location === location;
    return matchService && matchLocation;
  });
};

export const getUniqueServiceTypes = (caseStudies) => {
  const types = caseStudies.map(cs => cs.serviceType);
  return ['All', ...new Set(types)];
};

export const getUniqueLocations = (caseStudies) => {
  const locations = caseStudies.map(cs => cs.location);
  return ['All', ...new Set(locations)];
};