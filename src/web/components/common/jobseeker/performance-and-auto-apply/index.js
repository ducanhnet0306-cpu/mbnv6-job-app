import { useAppContext } from '@/context';
import React, { useEffect, useState } from 'react';
import {
  ActionWrapper,
  AutoApplyWrapper,
  Content,
  PerformanceAndAutoApplyWrapper,
  SubInfo,
  SubInfoWrapper,
  Times,
  TitleWrapper
} from './style';
import { bodyOverflow, numberWithDots, toVnDate } from '@/utils/common';
import { Switch } from '../../form';
import RecommendAutoApply from '../../auto-apply/recommend-auto-apply';
import { toast } from 'react-toastify';
import { jobseekerServices } from '@/services';
import { userAction } from '@/context/actions/user-action';

const PerformanceAndAutoApply = ({
  jobseeker = {},
  totalApplied,
  onView,
  onOpenMail,
  onViewOffPopup,
  isShowTooltip = false,
  renderContent
}) => {
  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();
  const [isRecommendAutoApply, setIsRecommendAutoApply] = useState(false);

  useEffect(() => {
    bodyOverflow(isRecommendAutoApply);

    return () => bodyOverflow(false);
  }, [isRecommendAutoApply, jobseeker]);

  useEffect(() => {
    setIsRecommendAutoApply(true);
  }, []);

  useEffect(() => {
    if (
      isMobile &&
      jobseeker &&
      !jobseeker?.apply_auto &&
      isRecommendAutoApply
    ) {
      scrollToId();
    }
  }, [isMobile, jobseeker, jobseeker?.apply_auto]);

  const onClickCard = (e, isClickCard = false) => {
    const notTriggerViewTypes = ['checkbox'];
    if (notTriggerViewTypes.includes(e.target.type) === false) {
      if (isClickCard) {
        if (isMobile) {
          onView();
        }
      } else {
        onView();
      }
    }
  };

  const scrollToId = () => {
    const targetElement = document.getElementById('auto-apply-box');
    if (targetElement) {
      window.scrollTo({
        top: 220,
        behavior: 'smooth'
      });
    }
  };

  const handleAutoApply = async email => {
    if (!jobseeker?.apply_auto) {
      const res = await jobseekerServices.autoApply({
        apply_auto: true,
        email: email,
        off_reason: ''
      });

      if (res.success) {
        await reloadJobseeker();
        toast.success('Bật tính năng tự động ứng tuyển thành công');
      } else {
        if (res?.error?.code == 'email_is_required') {
          onOpenMail();
        } else {
          toast.error(res?.error?.message);
        }
      }
    } else {
      // bật popup chọn lý do tắt tự động ứng tuyển
      onViewOffPopup();
    }
  };

  const reloadJobseeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: { ...resp.data } }
      });
    }
  };

  return (
    <PerformanceAndAutoApplyWrapper>
      <ActionWrapper>
        <span className="title">Thống kê hiệu quả</span>
        <SubInfoWrapper onClick={e => onClickCard(e, true)}>
          <SubInfo>
            <p className="title">Ngày cập nhật</p>
            <p className="content">{toVnDate(jobseeker?.updated)}</p>
          </SubInfo>

          <SubInfo>
            <p className="title">Lượt xem hồ sơ</p>
            <p className="content">{numberWithDots(jobseeker?.view || 0)}</p>
          </SubInfo>

          <SubInfo>
            <p className="title">
              {isMobile ? 'Lượt ứng tuyển' : 'Số tin đã ứng tuyển'}
            </p>
            <p className="content">{totalApplied}</p>
          </SubInfo>
        </SubInfoWrapper>

        <AutoApplyWrapper id="auto-apply-box" className="mobile-only">
          <TitleWrapper>
            <span>🔥 Ứng tuyển tự động</span>
            <Switch
              checked={jobseeker?.apply_auto}
              isSmall
              onChange={() => handleAutoApply(jobseeker?.email)}
              isAutoApply={true}
            />
          </TitleWrapper>
          {renderContent && renderContent()}
          {jobseeker && jobseeker?.apply_auto && jobseeker?.expired_msg && (
            <Times>{jobseeker?.expired_msg}</Times>
          )}
          {jobseeker &&
            !jobseeker?.apply_auto &&
            isRecommendAutoApply &&
            isShowTooltip && (
              <RecommendAutoApply
                top="54px"
                right="5px"
                active={isRecommendAutoApply}
                setActive={setIsRecommendAutoApply}
              />
            )}
        </AutoApplyWrapper>
      </ActionWrapper>

      <AutoApplyWrapper className="pc-only">
        <TitleWrapper>
          <span>🔥 Ứng tuyển tự động</span>
          <Switch
            checked={jobseeker?.apply_auto}
            isSmall
            onChange={() => handleAutoApply(jobseeker?.email)}
            isAutoApply={true}
          />
        </TitleWrapper>
        {renderContent && renderContent()}
        {jobseeker && jobseeker?.apply_auto && jobseeker?.expired_message && (
          <Times>{jobseeker?.expired_message}</Times>
        )}
        {jobseeker && !jobseeker?.apply_auto && isRecommendAutoApply && (
          <RecommendAutoApply
            top="58px"
            right="12px"
            setActive={setIsRecommendAutoApply}
          />
        )}
      </AutoApplyWrapper>
    </PerformanceAndAutoApplyWrapper>
  );
};

export default PerformanceAndAutoApply;
