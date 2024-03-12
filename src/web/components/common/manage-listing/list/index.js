import { useAppContext } from '@/context';
import React from 'react';
import ManageListingListMobile from './mobile';
import ManageListingListPC from './desktop';

const ManageListingList = ({
  classifieds,
  fetchAfterAction,
  onPageChange,
  pagination
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  return (
    <>
      {isMobile ? (
        <ManageListingListMobile
          classifieds={classifieds}
          fetchAfterAction={fetchAfterAction}
          pagination={pagination}
          onPageChange={onPageChange}
        />
      ) : (
        <ManageListingListPC
          classifieds={classifieds}
          fetchAfterAction={fetchAfterAction}
          pagination={pagination}
          onPageChange={onPageChange}
        />
      )}
    </>
  );
};

export default ManageListingList;
