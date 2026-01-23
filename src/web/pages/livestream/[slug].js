import ListingBase from '@/components/listing/listing-base';
import { Constant, Resources } from '@/resources';
import {
  classifiedServices,
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig,
  seoServices
} from '@/services';
import {
  convertFilterValues,
  convertObjectToObjectByID,
  convertObjectToParam
} from '@/utils/common';

const getSeoParam = p => {
  let s = '';
  const arr = ['city_id', 'district_id', 'job_type', 'tag_id'];
  arr.forEach(k => {
    if (p[k]) s += (s === '' ? '' : '&') + `${k}=${p[k]}`;
  });
  return s;
};

const LivestreamListing = props => (
  <ListingBase {...props} isHideTopAds={true} />
);

LivestreamListing.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: true
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: true,
      showLogo: false,
      showBack: true,
      showHamburgerMenu: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

LivestreamListing.getInitialProps = async ({ res, query }) => {
  // Get common configs.
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config;

  // Load specific configs for listing page (classified, quicklink, seo, ...).
  let filterValues = {};
  const { slug, page, job_sort, ...queryParams } = query;
  const path = `/livestream/${slug}`;

  const getFilterValuesResp = await filterServices.getFilterValues({
    path,
    ...queryParams
  });
  if (getFilterValuesResp.success) {
    filterValues = getFilterValuesResp.data || {};
  }

  if (!filterValues.filters) {
    return { menuConfig, footer: commonConfig.footer, notfound: true };
  }

  // Check redirect.
  if (filterValues.redirect > 0 && filterValues.url) {
    if (path !== filterValues.url) {
      if (res) {
        res.writeHead(302, { Location: filterValues.url });
        res.end();
      } else {
        window.location.href = filterValues.url;
        return;
      }
    }
  }

  let listingConfig = {};
  if (filterValues.filters && 'category_id' in filterValues.filters) {
    const filters = filterValues.filters;
    const objFilter = convertObjectToObjectByID(filters);
    const specialFilter = convertFilterValues(filters);

    const quicklinkTask = getApiResp(classifiedServices.getQuickLinks, {
      ...objFilter
    });

    const pageNo = Math.max(1, parseInt(query.page || 1));

    const offset = Constant.pagination.limit * (pageNo - 1);
    const classifiedTask = getApiResp(classifiedServices.getClassifieds, {
      ...convertObjectToParam(objFilter),
      offset,
      sort: 0,
      job_sort: job_sort || Constant.sort_type_latest,
      limit: Constant.pagination.limit,
      path: path
    });
    const specialTask = getApiResp(classifiedServices.getSpecials, {
      ...specialFilter,
      offset: 0,
      limit: 3,
      job_sort: job_sort || Constant.sort_type_latest
    });

    let seoFilter = getSeoParam(objFilter);
    if ('seo' in filterValues) {
      const v = filterValues.seo;
      seoFilter += `&id=${v.id}&key=${v.key}&hash=${v.hash}&v=${filterValues.version}`;
    }

    const seoTask = getApiResp(seoServices.getSeo, seoFilter);
    const filterConfigTask = getApiResp(filterServices.getFilterConfig, null);
    const jobConfigTask = getApiResp(commonServices.getJobConfig, null);

    const [classified, quicklink, specials, seo, filterConfig, jobConfig] =
      await Promise.all([
        classifiedTask,
        quicklinkTask,
        specialTask,
        seoTask,
        filterConfigTask,
        jobConfigTask
      ]);

    const id = filterValues.key_query;

    listingConfig = {
      id,
      classified,
      quicklink,
      specials,
      seo,
      filterValues,
      filterConfig,
      jobConfig
    };

    if (res) {
      res?.setHeader(
        'Cache-Control',
        process.env.NEXT_PUBLIC_CACHE_LISTING || 'public, max-age=30'
      );
    }

    return {
      menuConfig,
      footer: commonConfig.footer,
      categoryConfig: commonConfig.categories,
      citiesConfig: commonConfig.cities,
      ...listingConfig
    };
  } else {
    if (res) {
      res.writeHead(302, { Location: Resources.pages.listing });
      return res.end();
    } else {
      window.location.href = Resources.pages.listing;
      return;
    }
  }
};

export default LivestreamListing;
