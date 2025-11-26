import { getCandidateStatus } from './common';
import { getCategoryAncestors } from './ga-category';

export const getSelectJobGA = (item, config = {}, jobseeker = {}) => {
  return {
    event: 'select_job',
    post_id: item.id,
    post_category: config[item.category_id]?.name || null,
    post_category2: config[item.subcategory_id]?.name || null,
    // company_name chỉ có giá trị khi doanh nghiệp đã được duyệt, cờ is_company = true khi đăng tin với
    // vai trò doanh nghiệp (lúc này doanh nghiệp có thể chưa đc duyệt nên company_name k có giá trị).
    company_id: item.company_name ? item.user_id : null,
    company_name: item.company_name || null,
    salary: item.price_display,
    location: item.location,
    job_types: config[item.job_types[0]]?.name,
    job_type_id: item.job_types[0] ?? null,
    jobseeker_id: jobseeker?.user_id ?? null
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

  const subCatId = getSubCategoryId(item);
  const lst = getCategoryAncestors(categories, subCatId);
  const data = {
    event: event,
    post_id: item.id,
    post_name: item.title,
    // post_category: lst[0] ?? null,
    // post_category2: lst[1] ?? null,
    // post_category3: lst[2] ?? null,
    post_list_name: listName || null,
    post_list_position: item.position || null,
    post_location: item.location || null,
    post_user_id: item.user_id,
    city_id: item.city_id,
    district_id: item.district_id,
    ward_id: item.ward_id,
    user_id: self?.id,
    services: [item.service_id],
    service_start: new Date(item.service_start).getTime(),
    ...others
  };

  const jobTypes = item.job_types,
    org = item.organization;
  if (jobTypes && jobTypes.length > 0) {
    data.job_type_id = jobTypes[0];
    data.job_type = categories[jobTypes[0]]?.name;
  }
  if (org) {
    data.org_id = org?.id || null;
    data.org_name = org?.name || null;
  }
  if (jobSeeker) {
    data.jobseeker_id = jobSeeker?.user_id ?? null;
    data.jobseeker_g = jobSeeker?.gender ?? null;
    data.jobseeker_a = jobSeeker?.age ?? null;
  }

  dataLayer.push(data);
};

export const getSubCategoryId = item =>
  item.property_type ? item.property_type : item.subcategory_id;
