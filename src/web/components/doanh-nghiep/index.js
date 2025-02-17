import React, { useState } from 'react';
import {
  BusinessListingWrapper,
  BusinessSubtitle,
  BusinessTitle
} from './style';
import BusinessFilter from './filter';

const defaultValues = {
  keyword: '',
  location: '',
  partner_types: [],
  org_type_ids: [],
  org_size_ids: [],
  sort_type: 0,
  limit: 10,
  offset: 0
};

const BusinessListingComponent = ({ jobConfig }) => {
  const [params, setParams] = useState(defaultValues);
  const [loading, setLoading] = useState(false);
  const [organizations, setOrganizations] = useState([]);

  return (
    <>
      <BusinessTitle>Khám phá danh sách doanh nghiệp nổi bật</BusinessTitle>
      <BusinessSubtitle className="pc-only">
        Hiển thị <b>1-10 trên 30 kết quả</b> liên quan
      </BusinessSubtitle>
      <BusinessListingWrapper>
        <BusinessFilter
          params={params}
          setParams={setParams}
          jobConfig={jobConfig}
        />
      </BusinessListingWrapper>
    </>
  );
};

export default BusinessListingComponent;
