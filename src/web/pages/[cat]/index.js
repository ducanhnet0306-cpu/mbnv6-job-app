import ListingBase from "@/components/listing/listing-base";
import { Constant } from "@/resources";
import {
  classifiedServices,
  filterServices,
  getApiResp,
  getCommonConfig,
  seoServices
} from "@/services";
import {
  convertObjectToObjectByID,
  convertObjectToParam,
  convertObjectToParamByID,
  convertObjectToParamSeo,
  convertFilterValues,
  convertQueryToParam
} from "@/utils/common";

const ListingLevel1 = props => <ListingBase {...props} />;

ListingLevel1.config = {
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

ListingLevel1.getInitialProps = async ({ query }) => {
  // Get common configs.
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config;

  // Load specific configs for listing page (classified, quicklink, seo, ...).
  let filterResult = {};
  const getFilterValuesResp = await filterServices.getValues({
    path: `/${query.cat}${convertQueryToParam(query)}`
  });
  if (getFilterValuesResp.success) {
    filterResult = getFilterValuesResp.data || {};
  }

  if (!filterResult.filters) {
    return { menuConfig, footer: commonConfig.footer, notfound: true };
  }

  let listingConfig = {};
  if (filterResult.filters && "category_id" in filterResult.filters) {
    const filters = filterResult.filters;
    const objFilter = convertObjectToObjectByID(filters);
    const specialFilter = convertFilterValues(filters);

    const quicklinkTask = getApiResp(classifiedServices.getQuickLinks, {
      param: convertObjectToParamByID(filters)
    });
    const classifiedTask = getApiResp(classifiedServices.getClassified, {
      param: convertObjectToParam(objFilter),
      offset: 0,
      sort: 0,
      limit: 20
    });
    const specialTask = getApiResp(classifiedServices.getSpecial, {
      offset: 0,
      ...specialFilter
    });
    const seoTask = getApiResp(seoServices.getSeo, {
      page: `listing?${convertObjectToParamSeo(objFilter)}`
    });

    const [classified, quicklink, specials, seo] = await Promise.all([
      classifiedTask,
      quicklinkTask,
      specialTask,
      seoTask
    ]);

    const id = filterResult.key_query;

    listingConfig = {
      id,
      classified,
      quicklink,
      specials,
      seo,
      filterResult
    };
  }

  return { menuConfig, footer: commonConfig.footer, ...listingConfig };
};

export default ListingLevel1;
