export const gaPostEvent = (event, post, categoryConfig, jobseeker) => {
  const k = 'ga_' + event;
  if (!post || post[k]) return;
  post[k] = true;
  const org = post.organization;

  dataLayer.push({
    event: event,
    post_id: post.id,
    post_name: post.title,
    job_type: categoryConfig[post.job_types[0]]?.name ?? null,
    job_type_id: post.job_types[0] ?? null,
    post_location: post.location,
    min_salary: post.job_min_salary,
    max_salary: post.job_max_salary,
    salary_type: post.job_salary_type_name,
    city_id: post.city_id,
    district_id: post.district_id,
    ward_id: post.ward_id,
    post_user_id: post.user_id,
    jobseeker_id: jobseeker?.user_id ?? null,
    customer_type: self?.is_new ? 'new' : 'returning',
    org_id: org?.id ?? null,
    org_name: org?.name ?? null
  });
};

export const gaViewJob = (post, categoryConfig, jobseeker) => {
  gaPostEvent('view_job', post, categoryConfig, jobseeker);
};
