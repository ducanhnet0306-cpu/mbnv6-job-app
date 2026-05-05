import { useEffect, useMemo, useRef, useState } from 'react';
import {
  JobListWrapper,
  SimilarWrapper,
  JobListingContainer,
  JobListing,
  SilimarList,
  ImpressionTrackingWrapper
} from './style';
import { SplitLine } from '@/components/common';
import { bodyOverflow, formatDate, isShowTooltipApply } from '@/utils/common';
import { trackingContact, trackingView } from '@/utils/listing';
import { Constant, Resources } from '@/resources';
import { useAppContext } from '@/context';
import { SidebarDetail } from '../sidebar-detail';
import { allowShowContact, classifiedServices, jobServices } from '@/services';
import { toast } from 'react-toastify';
import JobApply from '@/components/job-apply';
import { gaPostItemEvent, gaView, getDetailListingGA } from '@/utils/ga';
import { ModalDetail } from '../modal-detail';
import SpecialJob from '../special';

import WarningInvalidInfoModal from '@/components/post-detail/warning-invalid-info-modal';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import ModalReportViolation from '@/components/post-detail/report-violation/modal';
import ListingPagination from '../pagination';
import LoginModal from '@/components/login-modal';
import SortListing from '../sort';
import { getUrlWithQuery } from '../listing-base';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import CardItemListing from '@/components/card/card-item';

const InfoAutoApplyPopup = dynamic(
  () => import('@/components/common/auto-apply/info-auto-apply'),
  {
    ssr: false
  }
);
const Similar = ({
  similars = [],
  onClickJob,
  detail,
  trackingIds,
  jobConfig,
  gaContactCall,
  setShowLogin,
  pushApplyGA,
  onApply,
  getDetail
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const showSimilar = similars.length > 0;
  if (!showSimilar) return null;

  return (
    <SimilarWrapper>
      <h2 className="panel-title">Tin đăng tương tự</h2>

      <SilimarList>
        {similars?.map(item => (
          <ImpressionTrackingWrapper
            key={item.id}
            item={item}
            trackingIds={trackingIds}
          >
            <CardItemListing
              item={item}
              jobConfig={jobConfig}
              showDetail={!!detail}
              onClick={onClickJob}
              post_listing={Constant.ga.post_list_name.listing}
              gaContactCall={gaContactCall}
              setShowLogin={setShowLogin}
              pushApplyGA={pushApplyGA}
              onApply={onApply}
              getDetail={getDetail}
              isActive={detail?.id === item.id}
            />
          </ImpressionTrackingWrapper>
        ))}
      </SilimarList>
    </SimilarWrapper>
  );
};

const ListingPosting = ({
  classifieds,
  similars,
  specials,
  total = 0,
  activePage,
  onPageChange,
  onTrackingGA,
  jobConfig = {},
  setDetail,
  detail,
  categoryConfig = {},
  citiesConfig = {},
  trackingIds,
  sortValue,
  setSortValue,
  currentFilterValues,
  setToggleEmail,
  activeToggleEmail,
  setActiveToggleEmail,
  hasBackground,
  isHideTopAds
}) => {
  const {
    state: {
      user: { authorized, jobseeker, self },
      common: { isMobile }
    }
  } = useAppContext();

  const router = useRouter();
  // const [sorts, setSorts] = useState(SortItems);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [openApply, setOpenApply] = useState(false);
  const [loadingApply, setLoadingApply] = useState(false);
  const [firstOpenDetail, setFirstOpenDetail] = useState(false);
  const [isDetailSpecial, setIsDetailSpecial] = useState(false);
  const [openWarnInvalidProfile, setOpenWarnInvalidProfile] = useState(false);
  const refTooltip = useRef(null);
  const [openTooltip, setOpenTooltip] = useState(true);
  const phoneRef = useRef(null);
  const [isShowPhoneTooltip, setIsShowPhoneTooltip] = useState(true);
  const [isOpenInfoAutoApply, setIsOpenInfoAutoApply] = useState(false);
  const [openFormReport, setOpenFormReport] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [itemDetail, setItemDetail] = useState(null);

  // useEffect(() => {
  //   if (filterConfig?.filters) {
  //     const sortFieldId = filterConfig?.fields[Constant.filters.field.sort];
  //     if (sortFieldId > 0) {
  //       setSorts(filterConfig.filters[sortFieldId]?.items || []);
  //     }
  //   }
  // }, [filterConfig]);

  useEffect(() => {
    // Case đóng form ứng tuyển.
    if (isMobile && detail && !openApply) {
      bodyOverflow(true);
    }
  }, [isMobile, detail, openApply]);

  useEffect(() => {
    if (detail) {
      if (!isMobile && firstOpenDetail) {
        const element = document.getElementById(detail.id);
        if (element) {
          element.scrollIntoView({ block: 'center' });
        }
        setFirstOpenDetail(false);
      }
    }

    if (!detail) {
      setFirstOpenDetail(true);
    }
  }, [detail]);

  const onClickSpecial = item => {
    if (item.id !== detail?.id || !isDetailSpecial) {
      onTrackingGA(item, Constant.ga.post_list_name.special);
      getDetail(item.id);
      setIsDetailSpecial(true);
      setIsShowPhoneTooltip(true);

      // Không áp dụng cuộn đối với tin nổi bật.
      setFirstOpenDetail(false);
    } else {
      // chọn lại item show tooltip
      if (item.id === detail?.id) {
        setOpenTooltip(
          isShowTooltipApply(detail.service_end, detail.subcategory_id)
        );
        setIsShowPhoneTooltip(true);
      }
    }
  };

  const onClickJob = (item, post_listing) => {
    if (item.id !== detail?.id || isDetailSpecial) {
      onTrackingGA(item, post_listing);
      getDetail(item.id);
      setIsDetailSpecial(false);
      setIsShowPhoneTooltip(true);
    } else {
      // chọn lại item show tooltip
      if (item.id === detail?.id) {
        setOpenTooltip(
          isShowTooltipApply(detail.service_end, detail.subcategory_id)
        );
        setIsShowPhoneTooltip(true);
      }
    }
  };

  const getDetail = async (id, quickClick) => {
    setLoadingDetail(true);

    if (quickClick && itemDetail && itemDetail?.id === id) {
      return { success: true, data: itemDetail };
    }

    const resp = await classifiedServices.getDetail({ id });
    if (resp.success) {
      quickClick ? setItemDetail(resp.data) : setDetail(resp.data);
      if (!quickClick) {
        trackingView(id, resp.data?.user_id);
      }

      gaView('view_job', categoryConfig, resp.data, null, self);

      setOpenTooltip(
        isShowTooltipApply(resp.data.service_end, resp.data.subcategory_id)
      );
    } else {
      if (resp.error?.code === '302' && resp.error?.message === 'redirect') {
        toast.error('Tin đăng đã được ẩn');
      } else {
        toast.error(resp.error.message);
      }
      quickClick ? setItemDetail(null) : setDetail(null);
    }

    setLoadingDetail(false);
    return { success: resp.success, data: resp?.data };
  };

  const onCloseDetail = () => {
    setDetail(null);
  };

  const pushApplyGA = i => {
    const itemGA = i || detail;
    const itemPush = getDetailListingGA(itemGA, categoryConfig);
    const data = {
      event: 'click_apply_job',
      user_id: self?.id ?? null,
      ...itemPush
    };
    dataLayer.push(data);
  };

  const onApply = async i => {
    const itemApply = i || detail;
    if (i) {
      gaPostItem(itemApply, 'apply_start');
    } else {
      gaPostDetail('apply_start');
    }
    if (!authorized) {
      setShowLogin(true);
      return;
    }

    if (jobseeker?.allow_apply === false) {
      setOpenWarnInvalidProfile(true);
      return;
    }

    setLoadingApply(true);

    const checkApplyResp = await jobServices.checkRead({
      recruiter_id: itemApply.user_id,
      classified_id: itemApply.id
    });

    if (checkApplyResp.success && !checkApplyResp.data.is_read) {
      setOpenApply(true);
    } else {
      const msg =
        checkApplyResp?.error?.message ||
        'Bạn đã ứng tuyển tin đăng này trước đó';
      toast.error(msg);
    }

    setLoadingApply(false);
  };

  const gaPostDetail = (event, i, others) => {
    gaPostItemEvent(
      event,
      categoryConfig,
      detail,
      null,
      self,
      jobseeker,
      others
    );
  };

  const gaPostItem = (i, event, others) => {
    gaPostItemEvent(event, categoryConfig, i, null, self, jobseeker, others);
  };

  const onClickChat = () => {
    gaPostDetail('contact_message_start');
    if (!authorized) {
      setShowLogin(true);
      return;
    }

    gaPostDetail('contact_message');
    gaPostDetail('apply_success', {
      post_action: 'message',
      apply_date: formatDate(new Date(), 'yyyy-MM-dd')
    });
    openChat();
    trackingContact(
      detail.id,
      detail.user_id,
      Constant.tracking_contact_type.chat
    );
  };

  const openChat = () => {
    window.open(
      Resources.pages.chat({
        user_id: detail.user_id,
        classified_id: detail.id
      })
    );
  };

  const nextTotal = classifieds?.length && total - classifieds.length;

  useOnClickOutside(refTooltip, () => {
    setOpenTooltip(false);
  });

  useOnClickOutside(phoneRef, () => {
    setIsShowPhoneTooltip(false);
  });

  //Handle form Báo cáo vi phạm
  const onCloseFormReport = () => setOpenFormReport(false);
  const onOpenFormReport = () => setOpenFormReport(true);

  const emptySpecialList = specials?.length === 0;

  const isListingSpecial = useMemo(() => specials?.length > 0, [specials]);

  const getListingBySort = async sortId => {
    const newUrl = getUrlWithQuery(currentFilterValues, sortId);

    router.push(newUrl, { scroll: true });
  };

  const isJobTypeDelete = jobseeker?.is_job_type_delete;

  const gaContactCall = (success, i) => {
    const item = i || detail;
    if (success) {
      gaPostDetail('contact_call', item);
      gaPostDetail('apply_success', item, {
        post_action: 'call',
        apply_date: formatDate(new Date(), 'yyyy-MM-dd')
      });
    } else {
      gaPostDetail('contact_call_start', item);
    }
  };

  return (
    <JobListingContainer
      empty={classifieds?.length === 0 && similars?.length === 0}
    >
      <JobListing showDetail={!!detail}>
        {/* <SortByWrapper>
        <span>Lọc tin theo:</span>
        <SortByRadioWrapper>
          {sorts.map(s => (
            <Radio
              key={s.id}
              id={s.id}
              value={s.id}
              label={s.name}
              checked={sortBy === s.id}
              onCheck={onChangeSort}
            />
          ))}
        </SortByRadioWrapper>
      </SortByWrapper> */}
        {/* {classifieds?.length > 0 && !isHideTopAds && (
          <SpecialJob
            specials={specials}
            jobConfig={jobConfig}
            onTrackingGA={onTrackingGA}
            onClick={onClickSpecial}
            showDetail={!!detail}
            activeItem={detail}
            categoryConfig={categoryConfig}
            isSpecial={isDetailSpecial}
            trackingIds={trackingIds}
            isListingSpecial={isListingSpecial}
            sortValue={sortValue}
            setSortValue={setSortValue}
            getListingBySort={getListingBySort}
            setIsShowPhoneTooltip={setIsShowPhoneTooltip}
            setToggleEmail={setToggleEmail}
            activeToggleEmail={activeToggleEmail}
            setActiveToggleEmail={setActiveToggleEmail}
            hasBackground={hasBackground}
            gaContactCall={gaContactCall}
            setShowLogin={setShowLogin}
            pushApplyGA={pushApplyGA}
            onApply={onApply}
            getDetail={getDetail}
          />
        )} */}

        {classifieds?.length > 0 && (
          <JobListWrapper
            emptySpecialList={emptySpecialList || isHideTopAds}
            hasMore={nextTotal > 0}
            hasBackground={hasBackground}
          >
            <div style={{ display: isListingSpecial ? 'none' : 'block' }}>
              <SortListing
                sortList={jobConfig?.job_sort || []}
                sortValue={sortValue}
                setSortValue={setSortValue}
                getListingBySort={getListingBySort}
                setToggleEmail={setToggleEmail}
                activeToggleEmail={activeToggleEmail}
                setActiveToggleEmail={setActiveToggleEmail}
              />
            </div>

            {classifieds?.map(item => (
              <ImpressionTrackingWrapper
                key={item.id}
                item={item}
                trackingIds={trackingIds}
              >
                <CardItemListing
                  item={item}
                  jobConfig={jobConfig}
                  showDetail={!!detail}
                  onClick={onClickJob}
                  post_listing={Constant.ga.post_list_name.listing}
                  gaContactCall={gaContactCall}
                  setShowLogin={setShowLogin}
                  pushApplyGA={pushApplyGA}
                  onApply={onApply}
                  getDetail={getDetail}
                  isActive={detail?.id === item.id}
                />
              </ImpressionTrackingWrapper>
            ))}

            <ListingPagination
              totalPage={Math.ceil(total / Constant.pagination.limit)}
              activePage={activePage}
              onPageChange={onPageChange}
              wrapperClassName="pagination-wrapper"
            />
          </JobListWrapper>
        )}

        {classifieds.length > 0 && similars?.length > 0 && (
          <SplitLine heightDesktop={32} heightMobile={24} />
        )}
        <Similar
          similars={similars}
          onClickJob={onClickJob}
          detail={detail}
          trackingIds={trackingIds}
          hidePartnerBadge={true}
          jobConfig={jobConfig}
          gaContactCall={gaContactCall}
          setShowLogin={setShowLogin}
          pushApplyGA={pushApplyGA}
          onApply={onApply}
          getDetail={getDetail}
        />
      </JobListing>

      {!isMobile && detail && (
        <SidebarDetail
          detail={detail}
          loadingDetail={loadingDetail}
          onClose={onCloseDetail}
          onApply={onApply}
          pushApplyGA={pushApplyGA}
          onChat={onClickChat}
          loadingApply={loadingApply}
          refTooltip={refTooltip}
          openTooltip={openTooltip}
          onOpenFormReport={onOpenFormReport}
          jobConfig={jobConfig}
          setIsShowPhoneTooltip={setIsShowPhoneTooltip}
          setShowLogin={setShowLogin}
          categoryConfig={categoryConfig}
        />
      )}

      {isMobile && detail && (
        <ModalDetail
          detail={detail}
          loadingDetail={loadingDetail}
          onClose={onCloseDetail}
          onApply={onApply}
          pushApplyGA={pushApplyGA}
          onChat={onClickChat}
          loadingApply={loadingApply}
          openApply={openApply}
          openWarningInvalidInfo={openWarnInvalidProfile}
          refTooltip={refTooltip}
          openTooltip={openTooltip}
          onOpenFormReport={onOpenFormReport}
          jobConfig={jobConfig}
          setShowLogin={setShowLogin}
          categoryConfig={categoryConfig}
        />
      )}

      {openApply && (
        <JobApply
          setActive={setOpenApply}
          detail={detail || itemDetail}
          categoryConfig={categoryConfig}
          citiesConfig={citiesConfig}
          onOpenAutoApply={() => setIsOpenInfoAutoApply(true)}
          gaApplyEvent={gaPostDetail}
        />
      )}

      {isOpenInfoAutoApply && !jobseeker?.apply_auto && !isJobTypeDelete && (
        <InfoAutoApplyPopup
          onClose={() => setIsOpenInfoAutoApply(false)}
          jobseeker={jobseeker}
          sourceCode="vln-listing"
        />
      )}

      {openWarnInvalidProfile && (
        <WarningInvalidInfoModal
          onClose={() => setOpenWarnInvalidProfile(false)}
        />
      )}

      {openFormReport && (
        <ModalReportViolation
          onClose={onCloseFormReport}
          detail={detail}
          open={openFormReport}
        />
      )}

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          detail={itemDetail || detail}
          open={showLogin}
        />
      )}
    </JobListingContainer>
  );
};

ListingPosting.defaultProps = {
  classifieds: [],
  specials: [],
  similars: []
};

export default ListingPosting;
