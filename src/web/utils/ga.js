import { Constant } from 'resources';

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

export const getListPost = (list, config, post_list_name) => {
  let newList = list.map(item => {
    return getPost(item, config, post_list_name);
  });
  return newList;
};

export const getPost = (item, config, post_list_name) => {
  let listCat = getCategoryList(
    config,
    item.gacategory_id ?? item.subcategory_id
  );
  return {
    post_name: item.title,
    post_id: item.id,
    post_category: listCat[0] ?? null,
    post_category2: listCat[1] ?? null,
    post_category3: listCat[2] ?? null,
    post_list_name: post_list_name,
    post_list_position: item.position
  };
};

export const getSelectJobGA = item => {
  return {
    event: 'select_job',
    post_id: item.id,
    post_category: item.category_id,
    post_category2: item.subcategory_id,
    company_id: item.company_id,
    company_name: item.company_name,
    salary: item.price_display,
    location: item.location,
    post_listing: 'post_listing'
  };
};

export const getChangeServiceGA = result => {
  return [
    {
      item_name: result.to_type.name,
      item_id: result.id,
      coupon: null,
      currency: 'VND',
      discount: null,
      price: result.fee,
      item_category: null,
      item_variant: result.from_type.name
    }
  ];
};

export const getPurchaseGA = (cart, config, result) => {
  let category = [];
  if (config && cart.category_id) {
    category = getCategoryList(config, cart.category_id);
  }
  let itemPurchasedArray = [
    {
      item_name: cart.name ?? null,
      item_id: cart.id ?? null,
      coupon: cart.coupon ? cart.coupon.code : null,
      currency: 'VND',
      discount: cart.price.discount ?? null,
      price: cart.price.amount ?? null,
      item_category: category[0] ?? null,
      item_variant: cart.price.description ?? null
    }
  ];
  let actionField = {};
  if (result) {
    actionField = {
      transaction_id: result.id ?? null,
      value: 0,
      currency: 'VND',
      coupon: cart.coupon ? cart.coupon.code : null
    };
  }

  return { itemPurchasedArray, actionField };
};

export const getPostGAFirst = (list, trackedList, page) => {
  let list_post = [];
  list.forEach((element, index) => {
    if (trackedList.indexOf(element.id) == -1) {
      element.position = index + 1;
      list_post.push(element);
    }
  });

  return list_post;
};

export const getBoundary = () => {
  return window.innerWidth < Constant.layout.width.lg
    ? Constant.ga.boundary.mobile
    : Constant.ga.boundary.desktop;
};

export const trackingGAList = (
  list,
  listGA,
  setListGA,
  post_view_name,
  categoryConfig
) => {
  if (list && list.length == 0) return;
  let arr = [];
  while (list.length > 0) {
    arr.push(list.pop());
  }
  if (arr.length > 0) {
    dataLayer.push({
      event: 'view_post_list',
      impressions: getListPost(arr, categoryConfig, post_view_name)
    });
  }
};

export const getKeywordImpressions = (keyword, type, position, cat, config) => {
  dataLayer.push({
    event: 'keyword_impressions',
    searchSuggest: keyword,
    searchCategory: config ? config[cat].name : null,
    searchTermPosition: position + 1,
    searchSuggestionType: type
  });
};

export const getKeywordClick = (
  keyword,
  type,
  position,
  cat,
  config,
  value
) => {
  dataLayer.push({
    event: 'keyword_click',
    searchTerm: value ?? null,
    searchSuggest: keyword,
    searchCategory: config && config[cat] ? config[cat].name : null,
    searchTermPosition: position + 1,
    searchSuggestionType: type
  });
};

export const addToWishlist = (item, isLike, config, index) => {
  let category = [];
  if (config && item.category_id) {
    category = getCategoryList(config, item.subcategory_id ?? item.category_id);
  }
  if (!isLike) {
    dataLayer.push({
      event: 'add_to_wishlist',
      post_name: item.title ?? '',
      post_id: item.id ?? '',
      post_category: category[0] ?? null,
      post_category2: category[1] ?? null,
      post_category3: category[2] ?? null,
      post_list_name: Constant.ga.post_list_name.favorites,
      post_list_position: index ?? null
    });
  }
};
