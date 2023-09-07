import { Constant } from 'resources';
import {
  convertObjectToObjectByID,
  convertFilterValues,
  convertObjectToParam
} from 'utils/common';
import ListingBase from 'components/listing/listing-base';
import {
  classifiedServices,
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig,
  seoServices
} from '@/services';

const ListingLevelN = props => {
  return <ListingBase {...props} />;
};

ListingLevelN.config = {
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
      mobile: true,
      showSearch: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

ListingLevelN.getInitialProps = async ({ query }) => {
  // Get common configs.
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config;

  // Load specific configs for listing page (classified, quicklink, seo, ...).
  let filterValues = {};
  const { cat, sub, ...queryParams } = query;
  const getFilterValuesResp = await commonServices.getFilterValues({
    path: `/${cat}/${sub}`,
    ...queryParams
  });
  if (getFilterValuesResp.success) {
    filterValues = getFilterValuesResp.data || {};
  }

  if (!filterValues.filters) {
    return {
      menuConfig,
      footer: commonConfig.footer,
      notfound: true
    };
  }

  let listingConfig = {};
  if (filterValues.filters && 'category_id' in filterValues.filters) {
    const filters = filterValues.filters;
    const objFilter = convertObjectToObjectByID(filters);
    const specialFilter = convertFilterValues(filters);

    const quicklinkTask = getApiResp(classifiedServices.getQuickLinks, {
      ...objFilter
    });
    convertObjectToParam(objFilter);
    const classifiedTask = getApiResp(classifiedServices.getClassifieds, {
      ...convertObjectToParam(objFilter),
      offset: 0,
      sort: 0,
      limit: Constant.pagination.limit
    });
    const specialTask = getApiResp(classifiedServices.getSpecials, {
      ...specialFilter,
      offset: 0,
      limit: 3
    });
    const seoTask = getApiResp(seoServices.getSeo, null);
    const filterConfigTask = getApiResp(filterServices.getFilterConfig, null);

    const [classified, quicklink, specials, seo, filterConfig] =
      await Promise.all([
        classifiedTask,
        quicklinkTask,
        specialTask,
        seoTask,
        filterConfigTask
      ]);

    const id = filterValues.key_query;

    listingConfig = {
      id,
      classified,
      quicklink,
      specials,
      seo,
      filterValues,
      filterConfig
    };
  }

  return { menuConfig, footer: commonConfig.footer, ...listingConfig };
};

export default ListingLevelN;
