import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { AccountNavigator } from '@/components/account/style';
import ManageListingFilter from './filter';
import { ManageListingContainer } from './style';
import { manageServices } from '@/services/manage-services';
import ManageListingList from './list';

const defaultParams = {
  page: 0,
  status_id: 0,
  classified_id: 0,
  service_id: 0
};

const defaultLimit = 20;

const ManageListingClassified = ({ filters }) => {
  const router = useRouter();

  const [filterTabs, setFilterTabs] = useState([]);
  const [params, setParams] = useState(defaultParams);
  const [classifieds, setClassifieds] = useState([]);

  //-------------Effects----------------------
  useEffect(() => {
    getClassifiedStatistic(params);
  }, [params.service_id]);

  useEffect(() => {
    getClassifieds({ ...params, limit: defaultLimit });
  }, [params]);

  //-------------Functions----------------------
  const onBack = () => {
    router.back();
  };

  const cleanQueryString = obj => {
    const newObj = { ...obj };
    for (let prop in newObj) {
      if (!newObj[prop] || newObj[prop] == 0) {
        delete newObj[prop];
      }
    }
    return newObj;
  };

  const getClassifiedStatistic = async params => {
    const resp = await manageServices.getClassifiedStatistic(
      cleanQueryString(params)
    );
    if (resp.success) {
      const arrMerge = filters.data.tabs.map(tab => {
        const obj = resp.data.find(o => o.status_id === tab.id);
        if (obj) {
          return { ...tab, ...obj };
        }
        return { ...tab, status_id: tab.id, total: 0 };
      });

      arrMerge[0].total = arrMerge
        .map(item => item.total)
        .reduce((a, b) => a + b);

      setFilterTabs(arrMerge);
    }
  };

  const getClassifieds = async params => {
    const resp = await manageServices.getClassifieds(cleanQueryString(params));

    if (resp.success) {
      setClassifieds(resp.data);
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
        <ManageListingFilter
          tabs={filterTabs}
          setParams={setParams}
          params={params}
        />

        <ManageListingList classifieds={classifieds} />
      </ManageListingContainer>
    </>
  );
};

export default ManageListingClassified;
