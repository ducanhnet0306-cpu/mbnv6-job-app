import { getCandidateStatus } from './common';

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

export const getDetailListingGA = (detail, categoryConfig) => ({
  post_id: detail.id,
  post_category: categoryConfig[detail.category_id]?.name || null,
  post_category2: categoryConfig[detail.subcategory_id]?.name || null,
  company_id: detail.business?.user_id || null,
  company_name: detail.business?.name || null,
  salary: detail.price_display,
  location: detail.location,
  job_types: categoryConfig[detail.job_types[0]]?.name
});

export const getCategoryList = (config, id) => {
  let catid = id;
  let list = [];
  if (!config || !config[catid]) return list;
  list.unshift(config[catid].name);

  while (config[catid].parent) {
    catid = config[catid].parent;
    list.unshift(config[catid].name);
  }

  return list;
};

export const gaPostItemEvent = (
  event,
  categories,
  item,
  listName,
  self,
  jobSeeker,
  others
) => {
  if (!item || item[event]) return;
  item[event] = true;
  others = others || {};

  const data = {
    event: event,
    post_id: item.id,
    post_name: item.title,
    post_list_name: listName || null,
    post_list_position: item.position || null,
    post_location: item.location || null,
    post_user_id: item.user_id,
    city_id: item.city_id,
    district_id: item.district_id,
    ward_id: item.ward_id || null,
    user_id: self?.id,
    services: [item.service_id],
    service_start: new Date(item.service_start).getTime() || null,
    service_apply_time: Date.now(),
    customer_type: self?.is_new ? 'new' : 'returning',
    email: self?.email || null,
    post_url: item.job_url,
    post_salary: item.price_display || null,
    post_job_level: null,
    work_type: item.job_contract_type_name || null,
    apply_source: 'web',
    post_keywords: null,
    ...others
  };

  const jobTypes = item.job_types,
    org = item.organization;
  if (jobTypes && jobTypes.length > 0) {
    data.job_type_id = jobTypes[0];
    data.job_type = categories[jobTypes[0]]?.name;
  }
  if (org) {
    data.post_company_name = org?.name || null;
  }
  if (jobSeeker) {
    data.jobseeker_id = jobSeeker?.user_id ?? null;
    data.jobseeker_g = jobSeeker?.gender ?? null;
    data.jobseeker_a = jobSeeker?.age ?? null;
  }

  dataLayer.push(data);
};

export const gaView = (event, categories, item, listName, self) => {
  const data = {
    event: event,
    post_id: item.id,
    post_name: item.title,
    post_list_name: listName || null,
    post_list_position: item.position || null,
    post_location: item.location || null,
    post_user_id: item.user_id,
    city_id: item.city_id,
    district_id: item.district_id,
    ward_id: item.ward_id || null,
    user_id: self?.id,
    services: [item.service_id],
    service_start: new Date(item.service_start).getTime() || null,
    customer_type: self?.is_new ? 'new' : 'returning',
    email: self?.email || null
  };

  const jobTypes = item.job_types;
  if (jobTypes && jobTypes.length > 0) {
    data.job_type_id = jobTypes[0];
    data.job_type = categories[jobTypes[0]]?.name;
  }

  dataLayer.push(data);
};
