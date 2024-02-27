import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { AccountNavigator } from '@/components/account/style';
import ManageListingFilter from './filter';
import { ManageListingContainer } from './style';
import { manageServices } from '@/services/manage-services';

const ManageListingClassified = () => {
  const router = useRouter();

  const [filters, setFilters] = useState({});
  const [filterTabs, setFilterTabs] = useState([]);

  //-------------Effects----------------------
  useEffect(() => {
    getFilters();
  }, []);
  //-------------Functions----------------------
  const onBack = () => {
    router.back();
  };

  const getFilters = async () => {
    const resp = await manageServices.getClassifiedFilters();

    if (resp.success) {
      setFilters({ ...resp.data });
      setFilterTabs(resp.data.tabs);
    }
  };

  return (
    <>
      <AccountNavigator
        title="Quản lý tin"
        btnLeft={true}
        btnRight={() => {}}
        onPrev={onBack}
      />

      <ManageListingContainer>
        <ManageListingFilter tabs={filterTabs} filters={filters} />
      </ManageListingContainer>
    </>
  );
};

export default ManageListingClassified;
