export const getNames = (ids, data, field = 'name') => {
  if (!ids || !data) return '';

  const idList = Array.isArray(ids) ? ids : [ids];

  let getName;

  // Detect data type
  if (Array.isArray(data)) {
    const map = new Map(data.map(item => [item.id, item]));
    getName = id => map.get(id)?.[field];
  } else {
    getName = id => data[id]?.[field];
  }

  return idList.map(getName).filter(Boolean).join(', ');
};

export const gaCVEvent = (event, self, data, jobConfig, categories) => {
  dataLayer.push({
    event: event,
    page_platform: 'Web',
    user_id: self?.id ?? null,
    email: data?.email ?? null,
    full_name: data?.full_name ?? null,
    birth_year: data?.birth_year ?? null,
    gender: data?.gender ?? null,
    education_level: getNames(data?.education, jobConfig.education) ?? null,
    job_type_id: data?.job_types ?? null,
    job_type: getNames(data?.job_types, categories) ?? null,
    work_type:
      getNames(data?.contract_type, jobConfig.job_contract_type) ?? null,
    city_id: data?.locations[0] ?? null,
    district_id: data?.locations.slice(1) ?? null,
    desired_benefits: getNames(data?.benefit_ids, jobConfig.benefits) ?? null,
    current_status: data?.is_ready
      ? 'Sẵn sàng đi làm ngay'
      : 'Cần thêm thời gian chuẩn bị',
    experience_years: getNames(data?.experience, jobConfig.experience) ?? null,
    phone: data?.phone ?? null,
    customer_type: self?.is_new ? 'new' : 'returning'
  });
};
