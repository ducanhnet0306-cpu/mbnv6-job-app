export const gaPageView = (pageType, jobType) => {
  dataLayer.push({
    event: 'PageView',
    page_platform: 'Web',
    page_type: pageType,
    job_type: jobType
  });
};
