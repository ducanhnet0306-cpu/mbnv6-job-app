import { getCandidateStatus } from './common';

export const getSelectJobGA = (item, config = {}) => {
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
    job_types: config[item.job_types[0]]?.name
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

export const getViewJobGA = (detail, categoryConfig) => ({
  event: 'view_job',
  post_id: detail.id,
  post_category: categoryConfig[detail.category_id]?.name,
  post_category2: categoryConfig[detail.subcategory_id]?.name,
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
