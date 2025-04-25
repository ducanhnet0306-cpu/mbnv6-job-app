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
import { numberWithDots, toVnDate } from '@/utils/common';
import { Switch } from '../../form';
import RecommendAutoApply from '../../auto-apply/recommend-auto-apply';
import { toast } from 'react-toastify';

const PerformanceAndAutoApply = ({
  jobseeker = {},
  totalApplied,
  onView,
  onOpenMail,
  onViewOffPopup
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [isRecommendAutoApply, setIsRecommendAutoApply] = useState(true);

  useEffect(() => {
    if (
      isMobile &&
      jobseeker &&
      !jobseeker?.auto_apply &&
      isRecommendAutoApply
    ) {
      scrollToId();
    }
  }, [isMobile, jobseeker, jobseeker?.auto_apply]);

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

  const handleAutoApply = async (email = '') => {
    if (jobseeker?.auto_apply) {
      const res = await otpServices.send({
        auto_apply: true,
        email: email,
        off_reason: ''
      });

      if (res.success) {
        toast.success('Bật tính năng tự động ứng tuyển thành công');
      } else {
        if (res?.error?.code == 'email_invalid') {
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
              checked={jobseeker?.auto_apply}
              isSmall
              onChange={handleAutoApply}
              isAutoApply={true}
            />
          </TitleWrapper>
          <Content>
            Gia tăng tối đa khả năng tìm việc bằng tính năng ứng tuyển tự động,
            hoàn toàn miễn phí
          </Content>

          {jobseeker && jobseeker?.auto_apply && jobseeker?.expired_msg && (
            <Times>{jobseeker?.expired_msg}</Times>
          )}
          {jobseeker && !jobseeker?.auto_apply && isRecommendAutoApply && (
            <RecommendAutoApply
              top="54px"
              right="5px"
              setActive={setIsRecommendAutoApply}
            />
          )}
        </AutoApplyWrapper>
      </ActionWrapper>

      <AutoApplyWrapper className="pc-only">
        <TitleWrapper>
          <span>🔥 Ứng tuyển tự động</span>
          <Switch
            checked={jobseeker?.auto_apply}
            isSmall
            onChange={handleAutoApply}
            isAutoApply={true}
          />
        </TitleWrapper>
        <Content>
          Gia tăng tối đa khả năng tìm việc bằng tính năng ứng tuyển tự động,
          hoàn toàn miễn phí
        </Content>

        {jobseeker && jobseeker?.auto_apply && jobseeker?.expired_msg && (
          <Times>{jobseeker?.expired_msg}</Times>
        )}
        {jobseeker && !jobseeker?.auto_apply && isRecommendAutoApply && (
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
