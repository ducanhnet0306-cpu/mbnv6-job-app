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
import { bodyOverflow, isShowTooltipApply } from '@/utils/common';
import { trackingContact, trackingView } from '@/utils/listing';
import { Constant, Resources } from '@/resources';
import { useAppContext } from '@/context';
import { SidebarDetail } from '../sidebar-detail';
import { allowShowContact, classifiedServices, jobServices } from '@/services';
import { toast } from 'react-toastify';
import JobApply from '@/components/job-apply';
import { getDetailListingGA } from '@/utils/ga';
import { ModalDetail } from '../modal-detail';
import SpecialJob from '../special';

import WarningInvalidInfoModal from '@/components/post-detail/warning-invalid-info-modal';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import ModalReportViolation from '@/components/post-detail/report-violation/modal';
import ListingPagination from '../pagination';
import LoginModal from '@/components/login-modal';
import SortListing from '../sort';
import { getUrlWithQuery } from '../listing-base';
import { useRouter } from 'next/router';
import { CardItem } from '@/components/card/item';
import { CardItemMobile } from '@/components/card/item-mobile';
import dynamic from 'next/dynamic';
import { gaViewJob } from '@/utils/ga-post-event';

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
  hidePartnerBadge = false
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
            {isMobile ? (
              <CardItemMobile
                item={item}
                onClick={onClickJob}
                post_listing={Constant.ga.post_list_name.similar}
                hidePartnerBadge={hidePartnerBadge}
              />
            ) : (
              <CardItem
                item={item}
                onClick={onClickJob}
                post_listing={Constant.ga.post_list_name.similar}
                isActive={item.id === detail?.id}
                showDetail={!!detail}
                hidePartnerBadge={hidePartnerBadge}
              />
            )}
          </ImpressionTrackingWrapper>
        ))}
      </SilimarList>
    </SimilarWrapper>
  );
};

const ListingPosting = ({
  classifieds = [],
  similars = [],
  specials = [],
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
  setOpenLogin,
  setStep,
  setReturnUrl,
  setIsTracking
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
      showDetail(item.id);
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
      showDetail(item.id);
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

  const viewJobGA = detail => {
    const data = gaViewJob(detail, categoryConfig);
    dataLayer.push({ ...data, user_id: self?.id ?? null });
  };

  const showDetail = async id => {
    setLoadingDetail(true);

    const resp = await classifiedServices.getDetail({ id });
    if (resp.success) {
      setDetail(resp.data);
      trackingView(id, resp.data?.user_id);
      viewJobGA(resp.data, categoryConfig);

      setOpenTooltip(
        isShowTooltipApply(resp.data.service_end, resp.data.subcategory_id)
      );
    } else {
      if (resp.error?.code === '302' && resp.error?.message === 'redirect') {
        toast.error('Tin đăng đã được ẩn');
      } else {
        toast.error(resp.error.message);
      }
      setDetail(null);
    }

    setLoadingDetail(false);
  };

  const onCloseDetail = () => {
    setDetail(null);
  };

  const pushApplyGA = () => {
    const data = {
      event: 'click_apply_job',
      user_id: self?.id ?? null,
      ...getDetailListingGA(detail, categoryConfig)
    };
    dataLayer.push(data);
  };

  const onApply = async () => {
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
      recruiter_id: detail.user_id,
      classified_id: detail.id
    });
    if (checkApplyResp.success && !checkApplyResp.data.is_read) {
      setOpenApply(true);
    } else {
      const msg =
        checkApplyResp?.error?.message ||
        'Bạn đã ứng tuyển tin đăng này trước đó';
      toast.info(msg);
    }

    setLoadingApply(false);
  };

  const pushChatGA = () => {
    dataLayer.push({
      event: 'apply_success',
      jobseeker_id: jobseeker?.user_id ?? null,
      jobseeker_g: jobseeker?.gender ?? null,
      jobseeker_a: jobseeker?.age ?? null,
      user_id: self?.id ?? null,
      post_id: detail?.id ?? null,
      title: detail?.title ?? null,
      jobtype_id: detail?.job_types[0] ?? null,
      city_id: detail?.city_id ?? null,
      ward_id: detail?.ward_id ?? null,
      org_id: detail?.organization ? detail?.organization?.id : null,
      org_name: detail?.organization ? detail?.organization?.name : null,
      position: 0,
      services: [detail.service_id],
      days: calculateDaysDifference(detail?.service_start),
      action: 'message'
    });
  };

  const calculateDaysDifference = dateString => {
    const target = new Date(dateString);
    const now = new Date();

    // Tính chênh lệch milliseconds
    const diffInMs = now - target;

    // Convert sang ngày
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    return diffInDays;
  };

  const onClickChat = () => {
    if (!authorized) {
      if (!onShowContact()) {
        return;
      }

      const chatUrl = Resources.pages.chat({
        user_id: detail.user_id,
        classified_id: detail.id
      });

      setOpenLogin(true);
      setStep('login');
      setReturnUrl(chatUrl);
      setIsTracking(true);
      return;
    }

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

  const nextTotal = total - classifieds.length;

  useOnClickOutside(refTooltip, () => {
    setOpenTooltip(false);
  });

  useOnClickOutside(phoneRef, () => {
    setIsShowPhoneTooltip(false);
  });

  //Handle form Báo cáo vi phạm
  const onCloseFormReport = () => setOpenFormReport(false);
  const onOpenFormReport = () => setOpenFormReport(true);

  const emptySpecialList = specials.length === 0;

  const isListingSpecial = useMemo(() => specials?.length > 0, [specials]);

  const getListingBySort = async sortId => {
    const newUrl = getUrlWithQuery(currentFilterValues, sortId);

    router.push(newUrl, undefined, { shallow: false, scroll: true });
  };

  const onShowContact = () => {
    const v = allowShowContact(detail.id);
    setShowLogin(!v);
    return v;
  };
  const isJobTypeDelete = jobseeker?.is_job_type_delete;
  return (
    <JobListingContainer
      empty={classifieds.length === 0 && similars.length === 0}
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
        {classifieds.length > 0 && (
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
          />
        )}

        {classifieds.length > 0 && (
          <JobListWrapper
            emptySpecialList={emptySpecialList}
            hasMore={nextTotal > 0}
          >
            {!isListingSpecial && (
              <SortListing
                sortList={jobConfig?.job_sort || []}
                sortValue={sortValue}
                setSortValue={setSortValue}
                getListingBySort={getListingBySort}
              />
            )}
            {classifieds?.map(item => (
              <ImpressionTrackingWrapper
                key={item.id}
                item={item}
                trackingIds={trackingIds}
              >
                {isMobile ? (
                  <CardItemMobile
                    item={item}
                    onClick={onClickJob}
                    post_listing={Constant.ga.post_list_name.listing}
                  />
                ) : (
                  <CardItem
                    item={item}
                    onClick={onClickJob}
                    post_listing={Constant.ga.post_list_name.listing}
                    isActive={item.id === detail?.id && !isDetailSpecial}
                    showDetail={!!detail}
                  />
                )}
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

        {classifieds.length > 0 && similars.length > 0 && (
          <SplitLine heightDesktop={32} heightMobile={24} />
        )}

        <Similar
          similars={similars}
          onClickJob={onClickJob}
          detail={detail}
          trackingIds={trackingIds}
          hidePartnerBadge={true}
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
          pushChatGA={pushChatGA}
          categoryConfig={categoryConfig}
          loadingApply={loadingApply}
          refTooltip={refTooltip}
          openTooltip={openTooltip}
          onOpenFormReport={onOpenFormReport}
          jobConfig={jobConfig}
          phoneRef={phoneRef}
          isShowPhoneTooltip={isShowPhoneTooltip}
          setIsShowPhoneTooltip={setIsShowPhoneTooltip}
          onShowContact={onShowContact}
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
          pushChatGA={pushChatGA}
          categoryConfig={categoryConfig}
          loadingApply={loadingApply}
          openApply={openApply}
          openWarningInvalidInfo={openWarnInvalidProfile}
          refTooltip={refTooltip}
          openTooltip={openTooltip}
          onOpenFormReport={onOpenFormReport}
          jobConfig={jobConfig}
          onShowContact={onShowContact}
        />
      )}

      {openApply && (
        <JobApply
          setActive={setOpenApply}
          detail={detail}
          categoryConfig={categoryConfig}
          citiesConfig={citiesConfig}
          onOpenAutoApply={() => setIsOpenInfoAutoApply(true)}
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
          isSubModal={isMobile}
          detail={detail}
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
