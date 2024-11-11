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
import ListingPosting from './post';
import ListingQuickLink from './quicklink';
import SEO from '../common/seo';
import ListingTag from './tag';
import ListingLink from './link';
import Filter from './filter';
import { classifiedServices, filterServices, getApiResp } from '@/services';
import {
  convertObjectToObjectByID,
  convertObjectToParam,
  getHash
} from '@/utils/common';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { Jobseeker } from './jobseeker';
import { useAppContext } from '@/context';
import { getSelectJobGA } from '@/utils/ga';
import { trackingImpression } from '@/utils/listing';
import ListingLinkV2 from './linkv2';

const trackingIds = [];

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

/** Cached classifieds. */
const _classifieds = {};

const getUrl = f => {
  return f.url + (f.query !== '' && !f.filters?.tag_id ? '?' + f.query : '');
};

const getPages = page => {
  let arr = [];
  for (let i = 1; i <= page; i++) {
    arr.push(i);
  }
  return arr;
};

const convertURLtoID = url => {
  return url.replace(/[^a-zA-Z0-9]/g, '');
};

const ListingBase = props => {
  loadFavoriteClassifieds();
  const router = useRouter();

  const {
    state: {
      user: { authorized, self, jobseeker },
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
    citiesConfig,
    jobConfig
  } = props;

  // Location hash for paging.
  const hashID = convertURLtoID(router.asPath);
  const hashPath = getHash(router.asPath);
  const hashPage = Math.max(1, parseInt(hashPath.page || 1));
  const hashFocusId = parseInt(hashPath.focus_id || 0);

  /* Config */
  const [currentId, setCurrentId] = useState(props.id);

  /* Classified */
  const [classifiedList, setClassifiedList] = useState(() => {
    if (hashPage > 1) {
      const data = _classifieds[hashID];
      if (data) {
        return data;
      }
    }
    return props.classified;
  });
  const [specialList, setSpecialList] = useState(specials || []);

  const [seoData, setSeoData] = useState(seo);
  const [quickLinks, setQuickLinks] = useState(quicklink);
  const [currentPage, setCurrentPage] = useState(1);
  const [newQuickJobs, setNewQuickJobs] = useState([]);

  /* Record filter */
  const [filters, setFilters] = useState(() =>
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
  const [detail, setDetail] = useState(null);
  const [loadMultiPageDone, setLoadMultiPageDone] = useState(false);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Listing',
      page_platform: 'Web',
      page_category: 'Jobs'
    });
  }, []);

  useEffect(() => {
    let t = setInterval(() => {
      trackingImpression(trackingIds);
    }, 300);
    return () => clearInterval(t);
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

      setDetail(null);
    }
  }, [props.id]);

  useEffect(() => {
    if (!router.isReady) return;

    const data = _classifieds[hashID];
    if (hashPage > 1) {
      if (data) {
        setClassifiedList(data);
      } else {
        const pages = getPages(hashPage);
        getClassifiedsAtPage(pages);
      }
    } else {
      if (!data) _classifieds[hashID] = props.classified;
      setClassifiedList(props.classified);
    }

    if (hashPage != currentPage) {
      setCurrentPage(hashPage);
    }
  }, [router]);

  useEffect(() => {
    if (!router.isReady) return;

    const getDataDone = hashPage === 1 || (hashPage > 1 && loadMultiPageDone);
    if (hashFocusId > 0 && getDataDone) {
      const element = document.getElementById(hashFocusId);
      if (element) {
        element.scrollIntoView({ block: 'center' });
      }
    }
  }, [router, loadMultiPageDone]);

  useEffect(() => {
    if (classifiedList.items.length === 0) {
      dataLayer.push({
        event: 'search_no_result',
        search_term: filters.q
      });
    }
  }, [classifiedList]);

  useEffect(() => {
    if (currentFilterValues?.links) {
      const getQuickJobs = currentFilterValues.links.slice(0, 5);

      setNewQuickJobs([
        ...getQuickJobs,
        {
          id: 0,
          name: 'Tất cả ngành nghề',
          icon_pos: { x: '74', y: '2986' },
          url: ''
        }
      ]);
    }
  }, [currentFilterValues?.links]);

  const tagId = currentFilterValues?.filters?.tag_id || 0;
  const hasClassified = classifiedList?.total > 0;

  const showTags = hasClassified && currentFilterValues.tags?.length > 0;

  const getClassifiedsAtPage = async pages => {
    let newItems = [];
    let total = 0;
    setLoadMultiPageDone(false);
    for (const page of pages) {
      let resp = await classifiedServices.getClassifieds({
        ...filters,
        offset: (page - 1) * Constant.pagination.limit,
        limit: Constant.pagination.limit
      });
      if (resp.success) {
        newItems = newItems.concat(resp.data.items);
        total = resp.data.total;
      }
    }
    const data = { total, items: newItems };
    _classifieds[hashID] = data;
    setClassifiedList(data);
    setLoadMultiPageDone(true);
  };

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

    const offset = currentPage * Constant.pagination.limit;
    const obj = { ...filters, offset, limit: Constant.pagination.limit };
    const params = convertObjectToParam(obj);
    const resp = await getApiResp(classifiedServices.getClassifieds, params);
    if (resp?.items) {
      const newPage = currentPage + 1;
      setCurrentPage(newPage);
      const newUrl = getUrl(currentFilterValues) + `#page=${newPage}`;
      const data = {
        total: resp.total,
        items: [...classifiedList.items, ...resp.items]
      };
      const urlID = convertURLtoID(newUrl);
      setClassifiedList(data);
      _classifieds[urlID] = data;

      router.push(newUrl, undefined, { shallow: true });
    }
    setLoading(false);
  };

  const onFilterChanged = async filter => {
    setDetail(null);
    setFilters(filter);

    if (filter.tag_id) {
      delete filter.tag_id;
      delete filter.q;
    }

    const filterValuesResp = await getApiResp(
      filterServices.getFilterValues,
      convertObjectToParam(filter)
    );
    if (
      filterValuesResp &&
      filterValuesResp.key_query != currentFilterValues.key_query
    ) {
      setCurrentPage(1);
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

  const onTrackingGA = (item, post_listing) => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({ ...data, post_listing });
  };

  const empty = classifiedList.items.length === 0;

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
          <h1>{seoData?.title || ''}</h1>
        </ListingTitleWrapper>

        <ListingContent>
          <ListingMain showDetail={!!detail}>
            {showTags && <ListingTag items={currentFilterValues.tags} />}

            {/* {showLinks && <ListingLink items={currentFilterValues.links} />} */}

            {showLinks && (
              <ListingLinkV2
                items={newQuickJobs}
                quickJobs={currentFilterValues.links}
              />
            )}

            {isMobile && (
              <div className="mobile-only">
                <Jobseeker
                  jobseeker={jobseeker}
                  authorized={authorized}
                  self={self}
                  citiesConfig={citiesConfig}
                  jobConfig={jobConfig}
                />
              </div>
            )}

            {empty && <ClassifiedNote status="empty" />}

            <ListingPosting
              classifieds={classifiedList.items}
              similars={classifiedList.similars}
              total={classifiedList?.total}
              specials={specialList.items}
              onViewMore={onViewMore}
              getMoreLoading={loading}
              sortBy={
                currentFilterValues?.filters[Constant.filters.field.sort] || 0
              }
              filterConfig={filterConfig}
              onChangeSort={onChangeSort}
              jobConfig={jobConfig}
              onTrackingGA={onTrackingGA}
              detail={detail}
              setDetail={setDetail}
              categoryConfig={categoryConfig}
              citiesConfig={citiesConfig}
              trackingIds={trackingIds}
            />
          </ListingMain>

          {!detail && (
            <ListingSidebar>
              <Jobseeker
                jobseeker={jobseeker}
                authorized={authorized}
                self={self}
                citiesConfig={citiesConfig}
                jobConfig={jobConfig}
              />

              <ListingQuickLink quicklink={quickLinks} />
            </ListingSidebar>
          )}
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
  specials: { total: 0, items: [] },
  jobConfig: {}
};

export default ListingBase;
