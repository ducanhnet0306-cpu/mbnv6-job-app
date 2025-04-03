import { useAppContext } from '@/context';
import React from 'react';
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

const PerformanceAndAutoApply = ({ jobseeker = {}, totalApplied, onView }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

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

        <AutoApplyWrapper className="mobile-only">
          <TitleWrapper>
            <span>🔥 Ứng tuyển tự động</span>
            <Switch
              checked={false}
              isSmall
              onChange={() => {}}
              isAutoApply={true}
            />
          </TitleWrapper>
          <Content>
            Gia tăng tối đa khả năng tìm việc bằng tính năng ứng tuyển tự động,
            hoàn toàn miễn phí
          </Content>

          <Times>Cần bật lại sau 7 ngày (23/03/2025)</Times>
        </AutoApplyWrapper>
      </ActionWrapper>

      <AutoApplyWrapper className="pc-only">
        <TitleWrapper>
          <span>🔥 Ứng tuyển tự động</span>
          <Switch
            checked={false}
            isSmall
            onChange={() => {}}
            isAutoApply={true}
          />
        </TitleWrapper>
        <Content>
          Gia tăng tối đa khả năng tìm việc bằng tính năng ứng tuyển tự động,
          hoàn toàn miễn phí
        </Content>

        <Times>Cần bật lại sau 7 ngày (23/03/2025)</Times>
      </AutoApplyWrapper>
    </PerformanceAndAutoApplyWrapper>
  );
};

export default PerformanceAndAutoApply;
