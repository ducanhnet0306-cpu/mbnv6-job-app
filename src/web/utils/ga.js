import { getCandidateStatus } from './common';

export const getSelectJobGA = (item, config = {}) => {
  return {
    event: 'select_job',
    post_id: item.id,
    post_category: config[item.category_id]?.name || null,
    post_category2: config[item.subcategory_id]?.name || null,
    company_id: item.company_id || null,
    company_name: item.company_name || null,
    salary: item.price_display,
    location: item.location
  };
};

const getCity = (locations, citiesConfig) => {
  let location = '';

  if (locations && locations.length > 0) {
    const city = citiesConfig[locations[0]];
    if (city) {
      location =
        city.parent === 0 ? city.name : citiesConfig[city.parent]?.name || '';
    }
  }

  return location;
};

export const getCandidateGA = (jobseeker = {}, citiesConfig = {}) => {
  return {
    profile_id: jobseeker.user_id,
    profile_type: jobseeker.is_satisfied ? 'Hồ sơ tốt' : null,
    location: getCity(jobseeker.locations, citiesConfig),
    profile_status: getCandidateStatus(jobseeker?.is_ready, true).name
  };
};
