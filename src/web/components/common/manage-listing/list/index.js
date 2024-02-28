import { useAppContext } from '@/context';
import React from 'react';
import ManageListingListMobile from './mobile';
import ManageListingListPC from './desktop';

const ManageListingList = ({ classifieds }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  return (
    <>
      {isMobile ? (
        <ManageListingListMobile classifieds={classifieds} />
      ) : (
        <ManageListingListPC classifieds={classifieds} />
      )}
    </>
  );
};

export default ManageListingList;
