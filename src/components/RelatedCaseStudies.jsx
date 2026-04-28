import React from 'react';
import CaseStudyCard from './CaseStudyCard';

const RelatedCaseStudies = ({ caseStudies }) => {
  if (!caseStudies || caseStudies.length === 0) return null;

  return (
    <div className="mt-16 pt-12 border-t border-primary/20">
      <h3 className="text-2xl font-bold text-white mb-8">Similar Projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {caseStudies.map(study => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </div>
    </div>
  );
};

export default RelatedCaseStudies;