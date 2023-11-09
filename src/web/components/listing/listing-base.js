import { useEffect, useState } from 'react';
import { loadFavoriteClassifieds } from '@/utils/favorites';
import { Breadcrumb, Container, SplitLine } from '../common';
import Meta from '../common/seo/meta';
import SlickStyle from '@/styles/slick';
import {
  ListingContent,
  ListingMain,
  ListingSidebar,
  ListingTitleWrapper
} from './style';
import { Constant } from '@/resources';
import ClassifiedNote from './note';
import ListingPosting, { Similar, SpecialJob } from './post';
import ListingQuickLink from './quicklink';
import SEO from '../common/seo';
import ListingTag from './tag';
import ListingLink from './link';
import Filter from './filter';
import {
  classifiedServices,
  filterServices,
  getApiResp,
  jobseekerServices
} from '@/services';
import {
  convertObjectToObjectByID,
  convertObjectToParam
} from '@/utils/common';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { JobseekerBox } from './jobseeker';
import { useAppContext } from '@/context';
import { getSelectJobGA } from '@/utils/ga';

const propTypes = {
  /** Filter values. */
  filterValues: PropTypes.object,
  /** Danh sách tin đăng có phân trang. */
  classified: PropTypes.object,
  /** Tin nổi bật có phân trang */
  specials: PropTypes.object,
  /** Filter config. */
  filterConfig: PropTypes.object,
  /** Category config. */
  categoryConfig: PropTypes.object
};

const getUrl = f => {
  return f.url + (f.query !== '' && !f.filters?.tag_id ? '?' + f.query : '');
};

const ListingBase = props => {
  loadFavoriteClassifieds();
  const router = useRouter();

  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const {
    filterValues,
    classified,
    quicklink,
    specials,
    seo,
    filterConfig,
    categoryConfig,
    citiesConfig
  } = props;

  /* Config */
  const [currentId, setCurrentId] = useState(props.id);

  /* Classified */
  const [classifiedList, setClassifiedList] = useState(classified);
  const [specialList, setSpecialList] = useState(specials);

  const [seoData, setSeoData] = useState(seo);
  const [quickLinks, setQuickLinks] = useState(quicklink);

  /* Record filter */
  const [offset, setOffset] = useState(Constant.pagination.limit);
  const [filters, setFilters] = useState(
    convertObjectToObjectByID(filterValues?.filters)
  );
  const [currentFilterValues, setCurrentFilterValues] = useState(
    filterValues ?? {
      url: '',
      query: '',
      filters: {},
      links: [],
      breadcrumbs: []
    }
  );

  const [loading, setLoading] = useState(false);
  const [jobseeker, setJobseeker] = useState(null);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      page_type: 'Listing',
      page_platform: 'Web',
      page_category: 'Jobs'
    });
  }, []);

  useEffect(() => {
    if (props.id && props.id !== currentId) {
      const filters = convertObjectToObjectByID(filterValues?.filters);

      setCurrentId(props.id);
      setClassifiedList(classified);
      setSpecialList(specials);
      setSeoData(seo);
      setQuickLinks(quicklink);
      trackingSearch(filters);
      setFilters(filters);
      setCurrentFilterValues(filterValues);
    }
  }, [props.id]);

  useEffect(() => {
    if (authorized) {
      getJobSeeker();
    }
  }, [authorized]);

  useEffect(() => {
    if (classifiedList.items.length === 0) {
      dataLayer.push({
        event: 'search_no_result',
        search_term: filters.q
      });
    }
  }, [classifiedList]);

  const getJobSeeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success) {
      setJobseeker(resp.data);
    }
  };

  const tagId = currentFilterValues?.filters?.tag_id || 0;
  const hasClassified = classifiedList.total > 0;

  const showTags = hasClassified && currentFilterValues.tags?.length > 0;

  const showLinks =
    hasClassified &&
    !showTags &&
    tagId == 0 &&
    currentFilterValues.links?.length > 0;

  if (props.notfound) {
    return (
      <Container>
        <ClassifiedNote status="404" />
      </Container>
    );
  }

  const onViewMore = async () => {
    setLoading(true);
    const obj = { ...filters, offset, limit: Constant.pagination.limit };
    const params = convertObjectToParam(obj);
    const resp = await getApiResp(classifiedServices.getClassifieds, params);
    if (resp?.items) {
      setOffset(offset + Constant.pagination.limit);
      setClassifiedList({
        total: resp.total,
        items: [...classifiedList.items, ...resp.items]
      });
    }
    setLoading(false);
  };

  const onFilterChanged = async filter => {
    setFilters(filter);

    const filterValuesResp = await getApiResp(
      filterServices.getFilterValues,
      convertObjectToParam(filter)
    );
    if (
      filterValuesResp &&
      filterValuesResp.key_query != currentFilterValues.key_query
    ) {
      setOffset(Constant.pagination.limit);
      const newUrl = getUrl(filterValuesResp);
      router.push(newUrl, undefined, { shallow: false, scroll: true });
    }
  };

  const trackingSearch = filters => {
    if (filters.q || filters.city_id || filters.district_id) {
      let location = [];
      if (filters.district_id) {
        location.push(citiesConfig[filters.district_id]?.name || '');
      }
      if (filters.city_id) {
        location.push(citiesConfig[filters.city_id]?.name || '');
      }

      dataLayer.push({
        event: 'view_search_result',
        search_term: filters.q,
        location: location.join(', ')
      });
    }
  };

  const onChangeSort = sortBy => {
    onFilterChanged({ ...filters, sort: sortBy });
  };

  const empty = classifiedList.items.length === 0;

  const onTrackingGA = (item, post_listing) => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({ ...data, post_listing });
  };

  return (
    <>
      <Meta {...seoData} />

      <SlickStyle />

      <Filter
        filterConfig={filterConfig}
        recordFilter={filters}
        setRecordFilter={onFilterChanged}
        resultsFilter={currentFilterValues}
      />

      <Container>
        <Breadcrumb
          data={currentFilterValues.breadcrumbs}
          layoutStyle={Constant.layout.style.common}
        />

        <ListingTitleWrapper>
          <h2>{seoData?.title || ''}</h2>
        </ListingTitleWrapper>

        <ListingContent>
          <ListingMain>
            {showTags && <ListingTag items={currentFilterValues.tags} />}

            {showLinks && <ListingLink items={currentFilterValues.links} />}

            {empty ? (
              <>
                <ClassifiedNote status="empty" />
                <Similar
                  similars={classifiedList.similars}
                  categoryConfig={categoryConfig}
                  onTrackingGA={onTrackingGA}
                />
              </>
            ) : (
              <>
                {isMobile && (
                  <JobseekerBox
                    jobseeker={jobseeker}
                    authorized={authorized}
                    self={self}
                  />
                )}

                <ListingPosting
                  classifieds={classifiedList.items}
                  similars={classifiedList.similars}
                  total={classifiedList.total}
                  specials={specialList.items}
                  onViewMore={onViewMore}
                  loading={loading}
                  sortBy={
                    currentFilterValues?.filters[Constant.filters.field.sort] ||
                    0
                  }
                  filterConfig={filterConfig}
                  onChangeSort={onChangeSort}
                  categoryConfig={categoryConfig}
                  jobseeker={jobseeker}
                  onTrackingGA={onTrackingGA}
                />
              </>
            )}
          </ListingMain>

          <ListingSidebar>
            <JobseekerBox
              jobseeker={jobseeker}
              authorized={authorized}
              self={self}
            />

            <ListingQuickLink quicklink={quickLinks} />
          </ListingSidebar>
        </ListingContent>

        <SplitLine heightMobile={12} heightDesktop={22} />

        <SEO data={seoData} />

        <SplitLine heightMobile={14} heightDesktop={30} />
      </Container>
    </>
  );
};

ListingBase.propTypes = propTypes;

ListingBase.defaultProps = {
  classified: { total: 0, items: [] },
  specials: { total: 0, items: [] }
};

export default ListingBase;
