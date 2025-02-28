import React, { useEffect, useState } from 'react';
import {
  BusinessListingWrapper,
  BusinessSubtitle,
  BusinessTitle,
  BusinessWrapper
} from './style';
import BusinessFilter from './filter';
import { orgServices } from '@/services';
import BusinessListing from './listing';
import SkeletonListing from './skeleton';
import { useAppContext } from '@/context';
import { scrollToTopSmoothly } from '@/utils/common';

const LIMIT = 10;
const DEFAULT_PAGE = 1;

const DEFAULT_VALUES = {
  keyword: '',
  location: '',
  org_type_filter: [],
  org_industries: [],
  org_sizes: [],
  org_sort: 3003,
  limit: LIMIT,
  offset: 0,
  page: DEFAULT_PAGE
};

const BusinessListingComponent = ({ jobConfig, citiesConfig }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  // params này dùng để truyền vào api
  const [params, setParams] = useState(DEFAULT_VALUES);
  // params này dùng để hiển thịthị
  const [displayParams, setDisplayParams] = useState(DEFAULT_VALUES);
  const [loading, setLoading] = useState(false);
  const [organizations, setOrganizations] = useState({});
  const [pagination, setPagination] = useState({
    rowPerPage: LIMIT,
    totalRows: 0
  });

  //-----------------------Effects-----------------------
  // Gọi API lấy danh sách doanh nghiệp khi component được render lần đầu ở mobile
  useEffect(() => {
    if (isMobile) {
      fetchOrganizations(params);
    }
  }, []);

  // Gọi API lấy danh sách doanh nghiệp khi params thay đổi ở desktop
  useEffect(() => {
    if (!isMobile && !params.keyword) {
      fetchOrganizations({ ...params, page: DEFAULT_PAGE });
    }
  }, [
    params.org_sizes.length,
    params.org_industries.length,
    params.org_type_filter.length,
    params.org_sort
  ]);

  //-----------------------Functions-----------------------
  // Function lấy danh sách doanh nghiệp
  const fetchOrganizations = async params => {
    setLoading(true);
    const newParams = {
      ...params,
      offset: (params.page - 1) * LIMIT,
      limit: LIMIT
    };
    // Gọi API lấy danh sách doanh nghiệp
    const resp = await orgServices.getOrganizationList(newParams);

    if (resp.success) {
      setOrganizations(resp.data);
      setPagination({ ...pagination, totalRows: resp.data.total });
    } else {
      setOrganizations({ items: [], total: 0 });
    }
    setLoading(false);
  };

  const onPageChange = async newPage => {
    await fetchOrganizations({
      ...params,
      page: newPage
    });
    setParams({ ...params, page: newPage });

    scrollToTopSmoothly(250);
  };

  // Danh sách các trường cần bỏ qua khi kiểm tra sự thay đổi của defaultValues
  const EXCLUDED_FIELDS = isMobile
    ? ['limit', 'offset', 'page', 'keyword']
    : ['limit', 'offset', 'page'];

  // Function kiểm tra giá trị hiện tại có khác với giá trị mặc định không
  const isDefaultValuesChanged = currentValues => {
    // Kiểm tra nếu currentValues không tồn tại
    if (!currentValues) return false;

    // So sánh từng property, bỏ qua các trường trong EXCLUDED_FIELDS
    return Object.keys(DEFAULT_VALUES)
      .filter(key => !EXCLUDED_FIELDS.includes(key)) // Lọc bỏ các trường không cần so sánh
      .some(key => {
        const initialValue = DEFAULT_VALUES[key];
        const currentValue = currentValues[key];

        // Xử lý trường hợp array
        if (Array.isArray(initialValue)) {
          // Kiểm tra độ dài array
          if (initialValue.length !== currentValue.length) return true;
          // Kiểm tra từng phần tử trong array
          return !initialValue.every(
            (val, index) => val === currentValue[index]
          );
        }

        // So sánh các giá trị thông thường
        return initialValue !== currentValue;
      });
  };

  const disabled = !isDefaultValuesChanged(params);
  const emptyData = !loading && organizations.total == 0;

  return (
    <BusinessWrapper>
      <BusinessTitle>Khám phá danh sách doanh nghiệp nổi bật</BusinessTitle>
      {organizations.total > 0 && (
        <BusinessSubtitle className="pc-only">
          Hiển thị{' '}
          <b>
            {organizations.total > LIMIT ? `1-${LIMIT}` : organizations.total}{' '}
            trên {organizations.total} kết quả
          </b>{' '}
          liên quan
        </BusinessSubtitle>
      )}

      <BusinessListingWrapper>
        <BusinessFilter
          params={params}
          setParams={setParams}
          jobConfig={jobConfig}
          citiesConfig={citiesConfig}
          disabled={disabled}
          defaultValues={DEFAULT_VALUES}
          fetchData={fetchOrganizations}
          loading={loading}
          getDisabled={isDefaultValuesChanged}
        />

        {loading ? (
          <SkeletonListing />
        ) : (
          <BusinessListing
            data={organizations.items}
            total={organizations.total}
            emptyData={emptyData}
            onPageChange={onPageChange}
            pagination={pagination}
            params={params}
          />
        )}
      </BusinessListingWrapper>
    </BusinessWrapper>
  );
};

export default BusinessListingComponent;
