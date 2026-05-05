export const gaPageView = (pageType, jobType, self) => {
  dataLayer.push({
    event: 'page_view',
    page_platform: 'Web',
    page_type: pageType,
    job_type: jobType,
    user_id: self?.id ?? null,
    email: self?.email ?? null,
    customer_type: self?.is_new ? 'new' : 'returning'
  });
};
