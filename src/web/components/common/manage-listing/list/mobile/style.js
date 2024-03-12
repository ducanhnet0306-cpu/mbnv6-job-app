import styled from 'styled-components';
import {
  ClassifiedBadge,
  ClassifiedPerformance,
  ClassifiedStatus,
  InfoClassified,
  renderButtonsClassified,
  renderButtonsPopupClassified,
  renderButtonsPopupClassifiedMobile
} from '../style';
import { useEffect, useState } from 'react';
import { manageServices } from '@/services/manage-services';

export const ManageListingListMobileContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 12px;
  background-color: #fff;
`;

const ManageListingListMobileItemWrapper = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 12px;
  border-radius: 4px;
  box-shadow: 0px 1px 8px 0px #0000001f;
`;

const ButtonsAction = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: flex-end;
`;

export const ManageListingListMobileItem = ({
  item,
  classifiedTracking,
  fetchAfterAction,
  totalApplied
}) => {
  const [dataTracking, setDataTracking] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (dataTracking.is_updating && !isLoading) {
      setTimeout(() => {
        updateDataTracking(item.id);
      }, 10000);
    }
  }, [dataTracking, isLoading]);

  useEffect(() => {
    let data = classifiedTracking.find(e => e.classified_id === item.id);

    if (data) {
      setDataTracking(data);
    }
  }, [classifiedTracking]);

  const updateDataTracking = async id => {
    setTimeout(async () => {
      const resp = await manageServices.getClassifiedsTracking({
        classified_id: [id]
      });

      if (resp.success) {
        setDataTracking(resp.data[0]);
      }
    }, 5000);
  };

  return (
    <ManageListingListMobileItemWrapper key={item.id}>
      <ClassifiedBadge serviceId={item.service_id} />
      <ClassifiedStatus item={item} />

      <InfoClassified item={item} />
      <ClassifiedPerformance
        data={dataTracking}
        item={item}
        totalApplied={totalApplied}
      />

      <ButtonsAction>
        {renderButtonsClassified(item, fetchAfterAction, updateDataTracking)}
        {renderButtonsPopupClassified(item, fetchAfterAction)}
      </ButtonsAction>
    </ManageListingListMobileItemWrapper>
  );
};

export const PaginationWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;
