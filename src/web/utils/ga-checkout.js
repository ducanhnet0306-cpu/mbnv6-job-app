export const gaCheckout = (
  event,
  categories,
  self,
  payment,
  classified,
  itemsTracking,
  coupon,
  others
) => {
  const customerType = self.is_new ? 'new' : 'returning';

  dataLayer.push({
    event: event,
    ecommerce: {
      transaction_id: payment?.tran_code || null,
      currency: 'VND',
      value: payment?.amount ?? 0,
      coupon: coupon ?? null,
      customer_type: customerType,
      items: itemsTracking
    },
    customer_type: customerType,
    user_id: classified.user_id ?? self.id ?? null,
    post_id: classified.id ?? null,
    post_category: classified.category_id,
    post_category2: classified.subcategory_id,
    post_category3: classified?.property_type ?? null,
    job_type: categories[classified?.job_types?.[0]]?.name ?? '',
    job_type_id: categories[classified?.job_types?.[0]]?.id ?? 0,
    ...others
  });
};
