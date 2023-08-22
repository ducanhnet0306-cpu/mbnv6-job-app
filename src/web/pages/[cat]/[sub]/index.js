import { Constant } from 'resources';
import { convertObjectToObjectByID, convertFilterValues } from 'utils/common';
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
  return (
    <ListingBase {...props} onFilterChanged={ListingLevelN.onFilterChanged} />
  );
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

ListingLevelN.record = {};
ListingLevelN.onFilterChanged = (filters, filterResult) => {
  ListingLevelN.record = { filters, filterResult };
};

ListingLevelN.getInitialProps = async ({ asPath }) => {
  // Get common configs.
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config;

  // Load specific configs for listing page (classified, quicklink, seo, ...).
  let filterValues = {};
  const getFilterValuesResp = await commonServices.getFilterValues({
    path: asPath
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
    const classifiedTask = getApiResp(classifiedServices.getClassifieds, {
      ...objFilter,
      offset: 0,
      sort: 0,
      limit: Constant.pagination.limit
    });
    const specialTask = getApiResp(classifiedServices.getSpecials, {
      offset: 0,
      ...specialFilter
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
