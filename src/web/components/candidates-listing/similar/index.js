import React from 'react';
import CandidateListing from '../listing';

const CandidateSimilar = ({
  similar,
  citiesConfig,
  jobConfig,
  totalView,
  title
}) => {
  return (
    <CandidateListing
      items={similar}
      totalView={totalView}
      citiesConfig={citiesConfig}
      jobConfig={jobConfig}
      title={title}
    />
  );
};

export default CandidateSimilar;
