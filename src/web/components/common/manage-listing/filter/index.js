import { useAppContext } from '@/context';
import React from 'react';
import ManageListingFilterMobile from './mobile';
import ManageListingFilterPC from './desktop';
import { VLNServices } from '@/utils/common';

const dataService = [{ id: 0, name: 'Loại dịch vụ' }, ...VLNServices];

const ManageListingFilter = ({ tabs, setParams, params }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <>
      {isMobile ? (
        <ManageListingFilterMobile
          tabs={tabs}
          filters={dataService}
          setParams={setParams}
          params={params}
        />
      ) : (
        <ManageListingFilterPC
          tabs={tabs}
          filters={dataService}
          setParams={setParams}
          params={params}
        />
      )}
    </>
  );
};

export default ManageListingFilter;
