export const gaPageView = (pageType, jobType, self) => {
  dataLayer.push({
    event: 'PageView',
    page_platform: 'Web',
    page_type: pageType,
    job_type: jobType,
    user_id: self?.id ?? null
  });
};
