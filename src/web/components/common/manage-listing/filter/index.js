import { useAppContext } from '@/context';
import React from 'react';
import ManageListingFilterMobile from './mobile';
import ManageListingFilterPC from './desktop';

const ManageListingFilter = ({ tabs, filters }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <>
      {isMobile ? (
        <ManageListingFilterMobile tabs={tabs} filters={filters} />
      ) : (
        <ManageListingFilterPC tabs={tabs} filters={filters} />
      )}
    </>
  );
};

export default ManageListingFilter;
