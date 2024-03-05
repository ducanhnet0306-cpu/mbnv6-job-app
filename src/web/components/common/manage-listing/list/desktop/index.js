import React, { useEffect, useState } from 'react';
import {
  ManageListingListPCContainer,
  ManageListingListPCItem,
  PaginationWrapper
} from './style';
import { manageServices } from '@/services/manage-services';
import Pagination from '@/components/common/pagination';
import { ManageListingNotFound } from '../style';

const ManageListingListPC = ({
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
    const resp = await manageServices.getTotalApplied({ classified_id: list });

    if (resp.success) {
      setTotalApplied(resp.data);
    }
  };

  const updateDataTracking = async id => {
    setDataTracking({
      is_updating: true,
      message: 'Đang cập nhật'
    });

    setTimeout(async () => {
      const resp = await manageServices.getClassifiedsTracking({
        classified_id: [id]
      });

      if (resp.success) {
        setDataTracking(resp.data[0]);
      }
    }, 5000);
  };

  if (classifieds.length == 0) {
    return <ManageListingNotFound minHeight="559px" />;
  }

  return (
    <ManageListingListPCContainer>
      {classifieds &&
        classifieds.map(classified => (
          <ManageListingListPCItem
            item={classified}
            dataTracking={classifiedTracking.find(
              e => e.classified_id === classified.id
            )}
            totalApplied={totalApplied.find(
              e => e.classified_id === classified.id
            )}
            fetchAfterAction={fetchAfterAction}
          />
        ))}

      <PaginationWrapper>
        <Pagination
          pagination={pagination}
          onPageChange={onPageChange}
          isChangeColor={true}
        />
      </PaginationWrapper>
    </ManageListingListPCContainer>
  );
};

export default ManageListingListPC;
