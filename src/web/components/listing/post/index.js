import { Fragment, useEffect, useMemo, useState } from 'react';
import {
  JobListWrapper,
  JobItem,
  SimilarWrapper,
  SortByWrapper,
  SortByRadioWrapper,
  Radio,
  JobContainer,
  SpecialJobWrapper,
  SpecialJobItem,
  ViewMoreWrapper,
  JobListingContainer,
  JobListing,
  ShrinkSpecialJobItem,
  SpecialWrapper,
  SilimarList
} from './style';
import { SplitLine } from '@/components/common';
import {
  bodyOverflow,
  getCoverBackgroundColor,
  numberWithDots
} from '@/utils/common';
import { ViewMoreButton } from '@/components/common/form';
import { SortItems } from '@/utils/listing';
import { Constant, Resources } from '@/resources';
import { useAppContext } from '@/context';
import { SidebarDetail } from '../sidebar-detail';
import { classifiedServices, jobServices } from '@/services';
import { toast } from 'react-toastify';
import JobApply from '@/components/job-apply';
import { getDetailListingGA } from '@/utils/ga';
import { ModalDetail } from '../modal-detail';

const SpecialJob = ({
  specials,
  jobConfig,
  onTrackingGA,
  onClick,
  showDetail,
  activeItem,
  categoryConfig,
  isSpecial
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const defaultBgColors = useMemo(() => {
    const ids = specials.map(item => item.id);
    return ids.map(() => getCoverBackgroundColor());
  }, [specials]);

  return (
    <>
      {specials?.length > 0 && (
        <>
          <SpecialWrapper>
            <>
              {specials.map((item, index) => (
                <Fragment key={item.id}>
                  {!isMobile && showDetail ? (
                    <ShrinkSpecialJobItem
                      item={{ ...item }}
                      onTrackingGA={onTrackingGA}
                      onClick={onClick}
                      isActive={
                        item.id === activeItem?.id && isSpecial ? true : false
                      }
                      categoryConfig={categoryConfig}
                    />
                  ) : (
                    <SpecialJobItem
                      item={{ ...item }}
                      jobConfig={jobConfig}
                      onTrackingGA={onTrackingGA}
                      onClick={onClick}
                      defaultBgColor={defaultBgColors[index]}
                    />
                  )}
                </Fragment>
              ))}
            </>
          </SpecialWrapper>

          {isMobile && (
            <SplitLine heightDesktop={0} heightMobile={8} bgrcolor="#f5f7f9" />
          )}
        </>
      )}
    </>
  );
};

const Similar = ({ similars = [], onClickJob, detail }) => {
  const showSimilar = similars.length > 0;
  if (!showSimilar) return null;

  return (
    <SimilarWrapper>
      <h2 className="panel-title">Tin đăng tương tự</h2>

      <SilimarList>
        {similars.map(item => (
          <JobItem
            key={item.id}
            item={item}
            isUrgent={item.is_urgent}
            onClick={onClickJob}
            post_listing={Constant.ga.post_list_name.similar}
            isActive={item.id === detail?.id}
          />
        ))}
      </SilimarList>
    </SimilarWrapper>
  );
};

const ListingPosting = ({
  classifieds,
  similars,
  specials,
  total,
  onViewMore,
  getMoreLoading,
  filterConfig,
  sortBy,
  onChangeSort,
  onTrackingGA,
  jobConfig,
  setDetail,
  detail,
  categoryConfig,
  citiesConfig
}) => {
  const {
    state: {
      user: { authorized },
      common: { isMobile }
    }
  } = useAppContext();

  // const [sorts, setSorts] = useState(SortItems);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [openApply, setOpenApply] = useState(false);
  const [loadingApply, setLoadingApply] = useState(false);
  const [firstOpenDetail, setFirstOpenDetail] = useState(false);
  const [isDetailSpecial, setIsDetailSpecial] = useState(false);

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

      // Không áp dụng cuộn đối với tin nổi bật.
      setFirstOpenDetail(false);
    }
  };

  const onClickJob = (item, post_listing) => {
    if (item.id !== detail?.id || isDetailSpecial) {
      onTrackingGA(item, post_listing);
      getDetail(item.id);
      setIsDetailSpecial(false);
    }
  };

  const getDetail = async id => {
    setLoadingDetail(true);

    const resp = await classifiedServices.getDetail({ id });
    if (resp.success) {
      setDetail(resp.data);
    } else {
      toast.error(resp.error.message);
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
      ...getDetailListingGA(detail, categoryConfig)
    };
    dataLayer.push(data);
  };

  const onApply = async () => {
    pushApplyGA();

    if (!authorized) {
      setOpenApply(true);
      return;
    }

    setLoadingApply(true);

    const checkApplyResp = await jobServices.checkApplied({
      recruiter_id: detail.user_id,
      classified_id: detail.id
    });
    if (checkApplyResp.success && !checkApplyResp.data.is_applied) {
      setOpenApply(true);
    } else {
      const msg =
        checkApplyResp.error.message ||
        'Bạn đã ứng tuyển tin đăng này trước đó';
      toast.info(msg);
    }

    setLoadingApply(false);
  };

  const pushChatGA = () => {
    const data = {
      event: 'click_chat',
      ...getDetailListingGA(detail, categoryConfig)
    };
    dataLayer.push(data);
  };

  const onClickChat = () => {
    pushChatGA();
    openChat();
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

  return (
    <JobListingContainer>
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

        <SpecialJob
          specials={specials}
          jobConfig={jobConfig}
          onTrackingGA={onTrackingGA}
          onClick={onClickSpecial}
          showDetail={!!detail}
          activeItem={detail}
          categoryConfig={categoryConfig}
          isSpecial={isDetailSpecial}
        />

        {classifieds.length > 0 && (
          <JobListWrapper>
            {classifieds?.map(item => (
              <JobItem
                key={item.id}
                item={item}
                isUrgent={item.is_urgent}
                onClick={onClickJob}
                post_listing={Constant.ga.post_list_name.listing}
                isActive={
                  item.id === detail?.id && !isDetailSpecial ? true : false
                }
              />
            ))}

            {nextTotal > 0 && (
              <ViewMoreWrapper>
                <ViewMoreButton onClick={onViewMore} disabled={getMoreLoading}>
                  {`Xem thêm ${numberWithDots(nextTotal)} tin`}
                  {!getMoreLoading && <img src="/icons/arrow-down-blue.svg" />}
                </ViewMoreButton>
              </ViewMoreWrapper>
            )}
          </JobListWrapper>
        )}

        {classifieds.length > 0 && similars.length > 0 && (
          <SplitLine heightDesktop={32} heightMobile={24} />
        )}

        <Similar similars={similars} onClickJob={onClickJob} detail={detail} />
      </JobListing>

      {!isMobile && detail && (
        <SidebarDetail
          detail={detail}
          loadingDetail={loadingDetail}
          onClose={onCloseDetail}
          onApply={onApply}
          onChat={onClickChat}
          categoryConfig={categoryConfig}
          loadingApply={loadingApply}
        />
      )}

      {isMobile && detail && (
        <ModalDetail
          detail={detail}
          loadingDetail={loadingDetail}
          onClose={onCloseDetail}
          onApply={onApply}
          onChat={onClickChat}
          categoryConfig={categoryConfig}
          loadingApply={loadingApply}
        />
      )}

      {openApply && (
        <JobApply
          setActive={setOpenApply}
          detail={detail}
          categoryConfig={categoryConfig}
          citiesConfig={citiesConfig}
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
