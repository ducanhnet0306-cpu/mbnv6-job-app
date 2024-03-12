import { manageServices } from '@/services/manage-services';
import React, { useEffect, useState } from 'react';
import {
  ManageListingListMobileContainer,
  ManageListingListMobileItem,
  PaginationWrapper
} from './style';
import Pagination from '@/components/common/pagination';
import { ManageListingNotFound } from '../style';

const ManageListingListMobile = ({
  classifieds,
  fetchAfterAction,
  onPageChange,
  pagination
}) => {
  const [dataTracking, setDataTracking] = useState({});
  const [classifiedTracking, setClassifiedTracking] = useState([]);
  const [totalApplied, setTotalApplied] = useState([]);

  useEffect(() => {
    if (classifieds.length > 0) {
      let list = [];
      classifieds.forEach(item => list.push(item.id));
      getClassifiedsTracking(list);
      getTotalApplied(list);
    }
  }, [classifieds]);

  const getClassifiedsTracking = async list => {
    const resp = await manageServices.getClassifiedsTracking({
      classified_id: list
    });

    if (resp.success) {
      setClassifiedTracking(resp.data);
    }
  };

  const getTotalApplied = async list => {
    const resp = await manageServices.getTotalApplied({ ids: list });

    if (resp.success) {
      setTotalApplied(resp.data);
    }
  };

  if (classifieds.length == 0) {
    return <ManageListingNotFound minHeight="calc(559px + 150px)" />;
  }

  return (
    <ManageListingListMobileContainer>
      {classifieds &&
        classifieds.map(classified => (
          <ManageListingListMobileItem
            item={classified}
            classifiedTracking={classifiedTracking}
            totalApplied={totalApplied.find(
              e => e.classified_id === classified.id
            )}
            fetchAfterAction={fetchAfterAction}
            key={classified.id}
          />
        ))}

      <PaginationWrapper>
        <Pagination
          pagination={pagination}
          onPageChange={onPageChange}
          isChangeColor={true}
        />
      </PaginationWrapper>
    </ManageListingListMobileContainer>
  );
};

export default ManageListingListMobile;
