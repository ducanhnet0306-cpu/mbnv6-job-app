'use client';
import queryString from 'query-string';
import { FC, useEffect, useState } from 'react';
import { useAppContext } from '@/context';
import { Constant, Resources } from '@/resources';
import {
  convertObjectToObjectByID,
  convertObjectToParam,
  isBrowser,
  scrollToTopSmoothly
} from '@/utils/common';
import { loadFavoriteClassifieds } from '@/utils/favorites';
import { gaPostItemEvent } from '@/utils/ga';
import { trackingContact, trackingImpression } from '@/utils/listing';
import { classifiedServices, filterServices, getApiResp } from '@/services';
import ClassifiedNote from './note';
import ListingPosting from './post';
import ListingQuickLink from './quicklink';
import SEO from '../common/seo';
import ListingTag from './tag';
import Filter from './filter';
import { Jobseeker } from './jobseeker';
import ListingLinkV2 from './linkv2';
import { Breadcrumb, Container, SplitLine } from '../common';
import SlickStyle from '@/styles/slick';
import {
  CharacterDecoration,
  ListingContent,
  ListingSidebar,
  ListingTitleWrapper,
  ListingWrapper,
  SuggestTitle
} from './style';
import { gaPageView } from '@/utils/ga-pageview';
import dynamic from 'next/dynamic';
import SuggestBottomBar from '../common/suggest-bottom-bar';
import { toast } from 'react-toastify';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAsPath } from '@/hooks/use-as-path';
import { filterAction } from '@/context/actions/filter';
import {
  ClassifiedItem,
  ClassifiedList,
  Filters,
  FilterValues,
  ListingBaseProps,
  SpecialList
} from '@/types/listing.types';
import { pushDataLayer } from '@/utils/data-layer';
import { isDateHasReward } from '@/utils/range-date';
import RewardBadgeNotify from '../home/reward-badge';

const LoginPopup = dynamic(() => import('../common/login-popup'), {
  ssr: false
});
const EmailPopup = dynamic(() => import('../common/email-popup'), {
  ssr: false
});

const trackingIds: number[] = [];

export const getUrl = (f: FilterValues) => {
  return f.url + (f.query !== '' && !f.filters?.tag_id ? '?' + f.query : '');
};

export const getUrlWithQuery = (filtersData: FilterValues, sort: number) => {
  let url = filtersData.url;
  const filtersDataQuery = queryString.parse(filtersData?.query || '');

  // query value
  if (Object.keys(filtersDataQuery).length > 0) {
    return url + `?${filtersData?.query}` + `&job_sort=${sort}`;
  } else {
    return url + `?job_sort=${sort}`;
  }
};

const ListingBase: FC<ListingBaseProps> = props => {
  loadFavoriteClassifieds();
  const router = useRouter();
  const asPath = useAsPath();
  const searchParams = useSearchParams();
  const page = searchParams?.get('page') ?? '1';
  const jobSort = searchParams?.get('job_sort') || '0';

  const {
    state: {
      user: { authorized, self, jobseeker },
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  const {
    filterValues,
    classified,
    quicklink,
    // specials,
    seo,
    filterConfig = {},
    categoryConfig = {},
    citiesConfig = {},
    jobConfig = {},
    isHideTopAds = false
  } = props;

  const [currentId, setCurrentId] = useState(props.id);
  const [classifiedList, setClassifiedList] = useState<ClassifiedList>(
    props.classified || { total: 0, items: [] }
  );
  // const [specialList, setSpecialList] = useState<SpecialList>(
  //   specials || { total: 0, items: [] }
  // );
  const [seoData, setSeoData] = useState(seo);
  const [quickLinks, setQuickLinks] = useState(quicklink);
  const [currentPage, setCurrentPage] = useState(+page || 1);

  const [filters, setFilters] = useState<Filters>(() =>
    convertObjectToObjectByID(filterValues?.filters)
  );
  const [currentFilterValues, setCurrentFilterValues] = useState<FilterValues>(
    filterValues ?? {
      url: '',
      query: '',
      filters: {},
      links: [],
      breadcrumbs: []
    }
  );
  const [detail, setDetail] = useState<ClassifiedItem | null>(null);
  const [isShowSuggestPosting, setIsShowSuggestPosting] = useState(false);
  const [isShowSuggestEmail, setIsShowSuggestEmail] = useState(false);
  const [sortValue, setSortValue] = useState(
    parseInt(jobSort) || Constant.sort_type_latest
  );
  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');
  const [returnUrl, setReturnUrl] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [toggleEmail, setToggleEmail] = useState(false);
  const [isActiveToggleEmail, setIsActiveToggleEmail] = useState(false);

  useEffect(() => {
    if (!self) return;
    gaPageView('Listing', null, self);
  }, [self]);

  // // Xử lý hiển thị bottom bar đăng tin miễn phí chỉ xuất hiện 1 lần và khi chưa filter
  // useEffect(() => {
  //   const isShowOnce = sessionStorage.getItem('is_show_posting_once');

  //   if (Object.keys(filters || {}).length > 2) {
  //     setIsShowSuggestPosting(false);
  //     return;
  //   }

  //   const timer = setTimeout(() => {
  //     if (!isShowOnce && Object.keys(filters || {}).length <= 2) {
  //       setIsShowSuggestPosting(true);
  //       sessionStorage.setItem('is_show_posting_once', 'true');
  //     }
  //   }, 3000);

  //   return () => clearTimeout(timer);
  // }, [filters]);

  // Xử lý hiển thị bottom bar thu thâp email chỉ xuất hiện 1 lần và khi không có tin khi filter
  useEffect(() => {
    const isShowOnce = sessionStorage.getItem('is_show_email_once');
    const timer = setTimeout(() => {
      if (!isShowOnce && classifiedList?.items?.length === 0) {
        setIsShowSuggestEmail(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [classifiedList]);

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
      classified && setClassifiedList(classified);
      // specials && setSpecialList(specials);
      setSeoData(seo);
      setQuickLinks(quicklink);
      trackingSearch(filters);
      setFilters(filters);
      setCurrentFilterValues(filterValues);
      setDetail(null);
      updateFilterValue(filterValues);
    }
  }, [props.id]);

  useEffect(() => {
    props.classified && setClassifiedList(props.classified);
    // props.specials && setSpecialList(props.specials);
    updateFilterValue(filterValues);
    const pageUpdate = Math.max(1, +page);
    if (pageUpdate !== currentPage) {
      setDetail(null);
      setCurrentPage(pageUpdate);
    }
  }, [asPath]);

  useEffect(() => {
    if (!isBrowser) {
      return;
    }
    if (classifiedList?.items?.length === 0) {
      pushDataLayer({
        event: 'search_no_result',
        search_term: filters.q,
        user_id: self?.id ?? null
      });
    }
  }, [classifiedList]);

  // Cờ này để tắt popup giới thiệu ứng tuyển tự động
  // Chỉ hiện 1 lần trong phiên đăng nhập của user
  useEffect(() => {
    return () => {
      sessionStorage.setItem(Constant.storageKey.hidden_auto_apply, 'true');
    };
  }, []);

  const updateFilterValue = (data: FilterValues) => {
    const value = data || {};
    dispatch({ type: filterAction.SET_FILTER_VALUES, payload: { ...value } });
  };

  const tagId = currentFilterValues?.filters?.tag_id || 0;
  const hasClassified = classifiedList?.total > 0;
  const hasShowTags =
    hasClassified && (currentFilterValues?.tags?.length ?? 0) > 0;

  const isShowLinks =
    hasClassified &&
    !hasShowTags &&
    tagId == 0 &&
    currentFilterValues?.links &&
    currentFilterValues?.links?.length > 0;

  if (props.notfound) {
    return (
      <Container>
        <ClassifiedNote status="404" />
      </Container>
    );
  }

  const onPageChange = async (newPage: number) => {
    if (newPage > 0 && newPage !== currentPage) {
      let newUrl = getUrl(currentFilterValues);
      const asPathObject = queryString.parse(asPath?.split('?')[1]);
      if (Object.keys(asPathObject).length > 0 && currentFilterValues?.query) {
        newUrl = newUrl + `&page=${newPage}` + `&job_sort=${sortValue}`;
      } else {
        newUrl = newUrl + `?page=${newPage}` + `&job_sort=${sortValue}`;
      }
      router.push(newUrl, { scroll: false });
      scrollToTopSmoothly(500);
    }
  };

  const onFilterChanged = async (filter: Filters) => {
    setDetail(null);
    setFilters(filter);
    setIsActiveToggleEmail(false);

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

      let newUrl = getUrlWithQuery(filterValuesResp, sortValue);

      router.push(newUrl, { scroll: true });
    }
  };

  const trackingSearch = (filters: Filters) => {
    if (filters.q || filters.city_id || filters.district_id) {
      let location = [];
      if (filters.district_id) {
        location.push(citiesConfig[filters.district_id]?.name || '');
      }
      if (filters.city_id) {
        location.push(citiesConfig[filters.city_id]?.name || '');
      }

      pushDataLayer({
        event: 'view_search_result',
        search_term: filters.q,
        location: location.join(', '),
        user_id: self?.id ?? null
      });
    }
  };

  const onTrackingGA = (item: any, post_listing: any) => {
    gaPostItemEvent(
      'select_job',
      categoryConfig,
      item,
      post_listing,
      self,
      jobseeker
    );
  };

  const handleClose = (type: string) => {
    switch (type) {
      // case 'posting':
      //   setIsShowSuggestPosting(false);
      //   sessionStorage.setItem('is_show_posting_once', 'true');
      //   break;

      case 'email':
        setIsShowSuggestEmail(false);
        sessionStorage.setItem('is_show_email_once', 'true');
        break;

      default:
        break;
    }
  };

  const handlePosting = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (!authorized) {
      setOpenLogin(true);
      setReturnUrl(Resources.pages.postingFlow);
      setStep('login');
      setIsTracking(false);
    } else {
      const resp = await classifiedServices.postingCheckBlock({
        site_id: 3
      });
      if (resp.success) {
        router.push(Resources.pages.postingFlow);
      } else {
        toast.error(resp.error?.message || Resources.generalError);
      }
    }
  };

  const handleCollectEmail = () => {
    setToggleEmail(true);

    pushDataLayer({
      event: 'email_collect',
      user_id: self?.id ?? 0,
      page_category_lv1: 'Danh sách tin',
      page_category_lv2: null,
      page_category_lv3: null,
      page_platform: 'Web',
      page_type: 'Item',
      entry_point: 'filter_no_result'
    });
  };

  const onCloseToggleEmail = () => {
    setToggleEmail(false);
  };

  // const DRIVER_ROUTES = ['/tag/viec-lam-tet'];
  // const getBackgroundConfig = (path: string) => {
  //   if (DRIVER_ROUTES.some(route => path?.includes(route))) {
  //     return {
  //       hasBackground: true,
  //       bgDesktop: Resources.images.bgDesktop,
  //       bgMobile: Resources.images.bgMobile
  //     };
  //   }
  //   return { hasBackground: false, bgDesktop: null, bgMobile: null };
  // };
  const bgConfig = { hasBackground: false, bgDesktop: null, bgMobile: null };
  const isEmpty = classifiedList?.items?.length === 0;

  return (
    <>
      <ListingWrapper {...bgConfig}>
        <SlickStyle />
        <RewardBadgeNotify />
        <Filter
          filterConfig={filterConfig}
          recordFilter={filters}
          setRecordFilter={onFilterChanged}
          resultsFilter={currentFilterValues}
          sortValue={sortValue}
          hasBackground={bgConfig.hasBackground}
        />

        <Container>
          <Breadcrumb data={currentFilterValues.breadcrumbs} />

          <ListingTitleWrapper>
            <h1>{seoData?.title || ''}</h1>
          </ListingTitleWrapper>

          <ListingContent>
            <div
              className={`w-full flex flex-col gap-2  ${
                !!detail ? 'max-w-full' : 'max-w-[846px]'
              }`}
            >
              {hasShowTags && (
                <ListingTag
                  items={currentFilterValues?.tags || []}
                  hasBackground={bgConfig.hasBackground}
                />
              )}

              {isShowLinks && (
                <ListingLinkV2
                  items={currentFilterValues.links}
                  sortValue={sortValue}
                />
              )}

              {isMobile && (
                <div className="mobile-only">
                  <Jobseeker
                    jobseeker={jobseeker}
                    authorized={authorized}
                    citiesConfig={citiesConfig}
                    jobConfig={jobConfig}
                    sourceCode="vln-listing"
                    setOpenLogin={setOpenLogin}
                    setStep={setStep}
                    setReturnUrl={setReturnUrl}
                    setIsTracking={setIsTracking}
                  />
                </div>
              )}

              {isEmpty && <ClassifiedNote status="empty" />}

              <ListingPosting
                classifieds={classifiedList?.items}
                similars={classifiedList?.similars}
                total={classifiedList?.total}
                // specials={specialList?.items}
                activePage={currentPage}
                onPageChange={onPageChange}
                jobConfig={jobConfig}
                onTrackingGA={onTrackingGA}
                detail={detail}
                setDetail={setDetail}
                categoryConfig={categoryConfig}
                citiesConfig={citiesConfig}
                trackingIds={trackingIds}
                sortValue={sortValue}
                setSortValue={setSortValue}
                currentFilterValues={currentFilterValues}
                setToggleEmail={setToggleEmail}
                activeToggleEmail={isActiveToggleEmail}
                setActiveToggleEmail={setIsActiveToggleEmail}
                hasBackground={bgConfig.hasBackground}
                isHideTopAds={true}
              />
            </div>

            {!detail && (
              <ListingSidebar>
                <Jobseeker
                  jobseeker={jobseeker}
                  authorized={authorized}
                  citiesConfig={citiesConfig}
                  jobConfig={jobConfig}
                  sourceCode="vln-listing"
                  setOpenLogin={setOpenLogin}
                  setStep={setStep}
                  setReturnUrl={setReturnUrl}
                  setIsTracking={setIsTracking}
                />

                <ListingQuickLink quicklink={quickLinks} />
                {bgConfig.hasBackground && (
                  <CharacterDecoration>
                    <img
                      src={Resources.images.characterDesktop}
                      alt="Mascot"
                      loading="lazy"
                    />
                  </CharacterDecoration>
                )}
              </ListingSidebar>
            )}
          </ListingContent>

          <SplitLine heightMobile={12} heightDesktop={22} />

          {+(page || 0) < 2 ? <SEO data={seoData} /> : null}

          <SplitLine heightMobile={14} heightDesktop={30} />
        </Container>

        {/* {isShowSuggestPosting && !isDateHasReward && (
          <SuggestBottomBar
            content={() => (
              <div>Bạn đang cần tuyển dụng? Đăng tin miễn phí ngay!</div>
            )}
            contentAction={() => (
              <a href={Resources.pages.postingFlow} onClick={handlePosting}>
                Đăng tin miễn phí
              </a>
            )}
            isOpen={isShowSuggestPosting}
            handleClose={() => handleClose('posting')}
          />
        )} */}

        {isShowSuggestEmail && classifiedList?.items?.length === 0 && (
          <SuggestBottomBar
            content={() => (
              <SuggestTitle>
                <img src="/icons/32/mail.svg" alt="" width={32} height={32} />
                <span className="pc-only">
                  Đăng ký để không bỏ lỡ tin đăng tương tự
                </span>
                <span className="mobile-only">Tiếp cận tin đăng mới nhất</span>
              </SuggestTitle>
            )}
            contentAction={() => (
              <span onClick={handleCollectEmail}>Nhận thông báo</span>
            )}
            isOpen={isShowSuggestEmail}
            handleClose={() => handleClose('email')}
          />
        )}

        {openLogin && (
          <LoginPopup
            open={openLogin}
            setOpen={setOpenLogin}
            returnUrl={returnUrl}
            currentStep={step}
            isTracking={isTracking}
            tracking={() =>
              trackingContact(
                detail?.id,
                detail?.user_id,
                Constant.tracking_contact_type.chat
              )
            }
            isSubModal={toggleEmail}
          />
        )}

        {toggleEmail && (
          <EmailPopup
            open={toggleEmail}
            onClose={onCloseToggleEmail}
            setIsActiveToggle={setIsActiveToggleEmail}
            detail={filters}
            self={self}
            setOpenLogin={setOpenLogin}
            setStep={setStep}
            setReturnUrl={setReturnUrl}
            setIsTracking={setIsTracking}
            titleBody={null}
            filters={filterValues?.filters}
          />
        )}
      </ListingWrapper>
    </>
  );
};

export default ListingBase;
