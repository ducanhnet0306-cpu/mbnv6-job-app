import { JobConfigType } from '@/app/(listing)/viec-lam-tot-nhat/page';
import CardItemListing from '@/components/card/card-item';
import InfoAutoApplyPopup from '@/components/common/auto-apply/info-auto-apply';
import JobApply from '@/components/job-apply';
import { Jobseeker } from '@/components/listing/jobseeker';
import { ModalDetail } from '@/components/listing/modal-detail';
import ListingPagination from '@/components/listing/pagination';
import { ImpressionTrackingWrapper } from '@/components/listing/post/style';
import ListingQuickLink from '@/components/listing/quicklink';
import { SidebarDetail } from '@/components/listing/sidebar-detail';
import LoginModal from '@/components/login-modal';
import ModalReportViolation from '@/components/post-detail/report-violation/modal';
import WarningInvalidInfoModal from '@/components/post-detail/warning-invalid-info-modal';
import { useAppContext } from '@/context';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { Constant, Resources } from '@/resources';
import { classifiedServices, jobServices } from '@/services';
import { ClassifiedItem } from '@/types/listing.types';
import { QuickLink } from '@/types/seo.types';
import { formatDate, isShowTooltipApply, numberWithDots } from '@/utils/common';
import { gaPostItemEvent, gaView, getDetailListingGA } from '@/utils/ga';
import { trackingContact, trackingView } from '@/utils/listing';
import Image from 'next/image';
import React, { useRef, useState } from 'react';
import { toast } from 'react-toastify';
import LoadingCard from './loading-card';

interface CategoryConfig {
  [key: string]: any;
}

interface ListingPostingProps {
  trackingIds?: number[];
  jobConfig?: JobConfigType;
  classifieds: ClassifiedItem[];
  onTrackingGA: (item: any, post: string) => void;
  detail: ClassifiedItem | null;
  setDetail: (detail: ClassifiedItem | null) => void;
  categoryConfig: CategoryConfig;
  total: number;
  activePage: number;
  onPageChange: (page: number) => void;
  citiesConfig: { [key: string]: any };
  setOpenLogin?: (value: boolean) => void;
  setStep?: (step: string) => void;
  setReturnUrl?: (returnUrl: string) => void;
  setIsTracking?: (tracking: boolean) => void;
  quickLinks?: QuickLink[];
  isHiddenJobseeker?: boolean;
  hasLoadCard?: boolean;
  loading?: boolean;
}

const ListingPosting: React.FC<ListingPostingProps> = ({
  classifieds,
  jobConfig,
  detail,
  setDetail,
  categoryConfig,
  trackingIds,
  onTrackingGA,
  total,
  activePage,
  onPageChange,
  citiesConfig,
  setOpenLogin,
  setStep,
  setReturnUrl,
  setIsTracking,
  quickLinks,
  isHiddenJobseeker = false,
  hasLoadCard = false,
  loading = false
}) => {
  const {
    state: {
      user: { authorized, jobseeker, self },
      common: { isMobile }
    }
  } = useAppContext();

  const refTooltip = useRef(null);

  const [loadingDetail, setLoadingDetail] = useState(false);
  const [openTooltip, setOpenTooltip] = useState(true);
  const [itemDetail, setItemDetail] = useState<ClassifiedItem | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [openWarnInvalidProfile, setOpenWarnInvalidProfile] = useState(false);
  const [loadingApply, setLoadingApply] = useState(false);
  const [openApply, setOpenApply] = useState(false);
  const [openFormReport, setOpenFormReport] = useState(false);
  const [isOpenInfoAutoApply, setIsOpenInfoAutoApply] = useState(false);

  useOnClickOutside(refTooltip, () => {
    setOpenTooltip(false);
  });

  const getDetail = async (id: number, quickClick: boolean) => {
    setLoadingDetail(true);
    if (quickClick && itemDetail && itemDetail?.id === id) {
      return { success: true, data: itemDetail };
    }
    const resp = await classifiedServices.getDetail({ id });
    if (resp.success) {
      quickClick ? setItemDetail(resp.data) : setDetail(resp.data);
      trackingView(id, resp.data?.user_id);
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

  const onClickJob = (item: ClassifiedItem, post_listing: string) => {
    if (item.id !== detail?.id) {
      onTrackingGA(item, post_listing);
      getDetail(item.id, false);
    } else {
      // chọn lại item show tooltip
      if (item.id === detail?.id) {
        setOpenTooltip(
          isShowTooltipApply(detail?.service_end, detail?.subcategory_id)
        );
      }
    }
  };

  const gaPostDetail = (
    event: string,
    i?: ClassifiedItem,
    others?: { post_action: string; apply_date?: string }
  ) => {
    const item = i || detail;
    gaPostItemEvent(event, categoryConfig, item, null, self, jobseeker, others);
  };

  const gaContactCall = (success: boolean, i: ClassifiedItem) => {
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

  const gaPostItem = (i: ClassifiedItem, event: string, others?: any) => {
    gaPostItemEvent(event, categoryConfig, i, null, self, jobseeker, others);
  };

  const pushApplyGA = (i: ClassifiedItem) => {
    const itemGA = i || detail;
    const itemPush = getDetailListingGA(itemGA, categoryConfig);
    const data = {
      event: 'click_apply_job',
      user_id: self?.id ?? null,
      ...itemPush
    };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(data);
  };

  const onApply = async (i: ClassifiedItem) => {
    const itemApply = i || detail;
    if (i) {
      gaPostItem(itemApply, 'apply_start');
    } else {
      gaPostDetail('apply_start', itemApply);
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

  const onCloseDetail = () => {
    setDetail(null);
  };

  const onClickChat = () => {
    gaPostDetail('contact_message_start');
    if (!authorized) {
      setShowLogin(true);
      return;
    }
    if (detail) {
      gaPostDetail('contact_message');
      gaPostDetail('apply_success', detail, {
        post_action: 'message',
        apply_date: formatDate(new Date(), 'yyyy-MM-dd')
      });
      openChat();
      trackingContact(
        detail?.id,
        detail?.user_id,
        Constant.tracking_contact_type.chat
      );
    }
  };

  const openChat = () => {
    window.open(
      Resources.pages.chat({
        user_id: detail?.user_id,
        classified_id: detail?.id
      })
    );
  };

  //Handle form Báo cáo vi phạm
  const onCloseFormReport = () => setOpenFormReport(false);
  const onOpenFormReport = () => setOpenFormReport(true);

  const isJobTypeDelete = jobseeker?.is_job_type_delete;
  const isEmpty = classifieds?.length === 0;
  const lengthList = Math.max(classifieds?.length, 10);

  return (
    <div
      className={`flex gap-6 px-6 pb-6 lg:pt-6 max-lg:px-4 max-lg:pb-4  ${
        isHiddenJobseeker ? 'w-full bg-[#FFF]' : ''
      }`}
    >
      <div
        className={`flex flex-col gap-4 w-full  ${
          detail ? 'max-w-[459px]' : 'max-w-[100%]'
        }
        ${isHiddenJobseeker ? 'w-full bg-[#FFF]' : 'lg:w-[calc(100%-298px)]'}
        `}
      >
        {isHiddenJobseeker && (
          <div className="text-base text-[#212325] max-lg:pt-3 max-lg:text-xs">
            Đang có
            <b>
              {` ${
                loading && hasLoadCard ? '_' : numberWithDots(total)
              } việc làm `}
            </b>
            phù hợp dành cho bạn.
          </div>
        )}
        {loading && hasLoadCard ? (
          <LoadingCard length={lengthList} />
        ) : (
          <>
            {!isEmpty ? (
              classifieds?.map(item => (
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
                    isHiddenQuickView={isHiddenJobseeker}
                    isActive={detail?.id === item.id}
                  />
                </ImpressionTrackingWrapper>
              ))
            ) : (
              <div className="flex flex-col gap-6 items-center justify-center">
                <Image
                  src={'/images/empty/empty-listing.png'}
                  width={320}
                  height={295}
                  className="max-lg:w-[173px] max-lg:h-[160px]"
                  alt=""
                />
                <p className="text-[15px] leading-[22.5px] text-center text-[#B1B3B5] max-lg:text-xs max-lg:w-[80%]">
                  Rất tiếc, không có công việc nào <br /> Bạn có thể điều chỉnh
                  lại bộ lọc để tìm thêm các công việc khác
                </p>
              </div>
            )}
            <div className="mx-auto pt-2">
              <ListingPagination
                totalPage={Math.ceil(total / Constant.pagination.limit)}
                activePage={activePage}
                onPageChange={onPageChange}
                wrapperClassName="pagination-wrapper"
                loading={false}
              />
            </div>
          </>
        )}
      </div>

      {!detail && !isHiddenJobseeker && (
        <div className="hidden lg:flex flex-col gap-2 w-[266px]">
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
        </div>
      )}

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
          setIsShowPhoneTooltip={() => {}}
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
          isChildrenModal={false}
        />
      )}

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          detail={itemDetail || detail}
          open={showLogin}
        />
      )}
    </div>
  );
};

export default ListingPosting;
