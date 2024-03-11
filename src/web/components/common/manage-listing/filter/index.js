import { useAppContext } from '@/context';
import React from 'react';
import ManageListingFilterMobile from './mobile';
import ManageListingFilterPC from './desktop';
import { VLNServices } from '@/utils/common';

const dataService = [{ id: 0, name: 'Loại dịch vụ' }, ...VLNServices];

const ManageListingFilter = ({
  tabs,
  setParams,
  params,
  pagination,
  setPagination,
  keyWord,
  setKeyWord
}) => {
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
          pagination={pagination}
          setPagination={setPagination}
          keyWord={keyWord}
          setKeyWord={setKeyWord}
        />
      ) : (
        <ManageListingFilterPC
          tabs={tabs}
          filters={dataService}
          setParams={setParams}
          params={params}
          pagination={pagination}
          setPagination={setPagination}
          keyWord={keyWord}
          setKeyWord={setKeyWord}
        />
      )}
    </>
  );
};

export default ManageListingFilter;
