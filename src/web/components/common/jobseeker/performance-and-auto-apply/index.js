import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import {
  ActionWrapper,
  PerformanceAndAutoApplyWrapper,
  SubInfo,
  SubInfoWrapper
} from './style';
import { bodyOverflow, numberWithDots, toVnDate } from '@/utils/common';
import AutoApply from '../../auto-apply';
import styled from 'styled-components';
import { Constant } from '@/resources';

const Content = styled.div`
  font-size: 13px;
  line-height: 150%;
`;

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
  const [isRecommendAutoApply, setIsRecommendAutoApply] = useState(false);

  useEffect(() => {
    if (isRecommendAutoApply) {
      bodyOverflow(isRecommendAutoApply);

      return () => bodyOverflow(false);
    }
  }, [isRecommendAutoApply, jobseeker]);

  useEffect(() => {
    if (!jobseeker) return;

    const isHideAutoApplyInfo = sessionStorage.getItem(
      Constant.storageKey.hidden_auto_apply
    );

    if (!isHideAutoApplyInfo && !jobseeker?.apply_auto) {
      setIsRecommendAutoApply(true);
    }
  }, [jobseeker]);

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

        <AutoApply
          className="mobile-only"
          jobseeker={jobseeker}
          active={isRecommendAutoApply}
          setActive={setIsRecommendAutoApply}
          isShowTooltip={true}
          renderContent={() => (
            <Content>
              Gia tăng tối đa khả năng tìm việc bằng tính năng ứng tuyển tự
              động, hoàn toàn miễn phí
            </Content>
          )}
          onOpenMail={onOpenMail}
          onViewOffPopup={onViewOffPopup}
          sourceCode="vln-cv-detail"
        />
      </ActionWrapper>

      <AutoApply
        className="pc-only"
        jobseeker={jobseeker}
        active={isRecommendAutoApply}
        setActive={setIsRecommendAutoApply}
        isShowTooltip={true}
        renderContent={() => (
          <Content>
            Gia tăng tối đa khả năng tìm việc bằng tính năng ứng tuyển tự động,
            hoàn toàn miễn phí
          </Content>
        )}
        onOpenMail={onOpenMail}
        onViewOffPopup={onViewOffPopup}
        sourceCode="vln-cv-detail"
      />
    </PerformanceAndAutoApplyWrapper>
  );
};

export default PerformanceAndAutoApply;
