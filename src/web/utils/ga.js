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
