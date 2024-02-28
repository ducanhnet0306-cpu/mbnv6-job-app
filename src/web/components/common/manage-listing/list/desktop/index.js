import React from 'react';
import { ManageListingListPCContainer, ManageListingListPCItem } from './style';

const ManageListingListPC = ({ classifieds }) => {
  console.log('classifieds', classifieds);

  return (
    <ManageListingListPCContainer>
      {classifieds &&
        classifieds.map(classified => (
          <ManageListingListPCItem item={classified} />
        ))}
    </ManageListingListPCContainer>
  );
};

export default ManageListingListPC;
