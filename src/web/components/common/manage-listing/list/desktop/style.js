import styled from 'styled-components';
import {
  ClassifiedBadge,
  ClassifiedStatus,
  InfoClassified,
  renderButtonsClassified,
  renderButtonsPopupClassified
} from '../style';
import { useEffect } from 'react';

export const ManageListingListPCContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 24px;
  border-radius: 4px;
  background-color: #fff;
`;

const ManageListingListPCItemWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  border: 1px solid #ecedef;
  border-radius: 4px;
  padding: 16px;
`;

const InfoClassifiedWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

const InfoClassifiedDetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: calc(50% - 16px);
`;

const InfoClassifiedButtonsWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: flex-end;
`;

const LineVertical = styled.div`
  width: 1px;
  background: #d9d9d9;
  border-radius: 1px;
`;

const ClassifiedPerformanceWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: calc(50% - 16px);
`;

const ClassifiedPerformanceTitle = styled.span`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: #000000;
`;

const ClassifiedPerformanceBoxWrapper = styled.div`
  display: flex;
  gap: 8px;
`;

const ClassifiedPerformanceBox = styled.div`
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  gap: 8px;
  border-radius: 8px;
  border: 1px solid #084ab9;
  padding: 4px 12px;
  width: 115px;

  .title {
    font-family: Arial;
    font-size: 12px;
    line-height: 18px;
  }

  .content {
    font-family: Arial;
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #084ab9;
  }
`;

const ClassifiedPerformanceDetail = styled.div`
  position: relative;
  display: flex;
  gap: 4px;
  align-items: center;
  justify-content: flex-end;
  cursor: pointer;

  span {
    font-family: Arial;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    display: flex;
    gap: 4px;
    align-items: center;
  }

  ::after {
    content: url('/icons/quick-view-black.svg');
    width: 16px;
    height: 16px;
  }

  &:hover {
    span {
      color: #084ab9;
    }

    ::after {
      content: url('/icons/quick-view-blue.svg');
      width: 16px;
      height: 16px;
    }
  }
`;

const ClassifiedPerformance = ({ data, item }) => {
  return (
    <ClassifiedPerformanceWrapper>
      <ClassifiedPerformanceTitle>Hiệu quả đăng tin</ClassifiedPerformanceTitle>

      <ClassifiedPerformanceBoxWrapper>
        <ClassifiedPerformanceBox>
          <span className="title">Vị trí</span>
          <span className="content">{data.page}</span>
        </ClassifiedPerformanceBox>
        <ClassifiedPerformanceBox>
          <span className="title">Lượt xem tin</span>
          <span className="content">{item.total_views}</span>
        </ClassifiedPerformanceBox>
        <ClassifiedPerformanceBox>
          <span className="title">Lượt ứng tuyển</span>
          <span className="content">{data.page}</span>
        </ClassifiedPerformanceBox>
      </ClassifiedPerformanceBoxWrapper>

      <ClassifiedPerformanceDetail>
        <span>Xem thống kê chi tiết</span>
      </ClassifiedPerformanceDetail>
    </ClassifiedPerformanceWrapper>
  );
};

export const ManageListingListPCItem = ({
  item,
  dataTracking,
  updateDataTracking,
  classifiedTracking,
  setDataTracking
}) => {
  useEffect(() => {
    let data = classifiedTracking.find(e => e.classified_id === item.id);

    if (data) {
      setDataTracking(data);
    }
  }, [classifiedTracking]);

  return (
    <ManageListingListPCItemWrapper key={item.id}>
      <ClassifiedBadge serviceId={item.service_id} />
      <ClassifiedStatus item={item} />
      <InfoClassifiedWrapper>
        <InfoClassifiedDetailWrapper>
          <InfoClassified item={item} />

          <InfoClassifiedButtonsWrapper>
            {renderButtonsClassified(item, updateDataTracking)}
            {renderButtonsPopupClassified(item)}
          </InfoClassifiedButtonsWrapper>
        </InfoClassifiedDetailWrapper>

        <LineVertical />

        <ClassifiedPerformance data={dataTracking} item={item} />
      </InfoClassifiedWrapper>
    </ManageListingListPCItemWrapper>
  );
};
