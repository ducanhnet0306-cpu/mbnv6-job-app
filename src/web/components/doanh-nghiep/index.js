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
import { toast } from 'react-toastify';
import SkeletonListing from './skeleton';
import { useAppContext } from '@/context';

const limit = 10;
const defaultPage = 1;

const defaultValues = {
  keyword: '',
  location: '',
  partner_types: [],
  org_type_ids: [],
  org_size_ids: [],
  sort_type: 0,
  limit: limit,
  offset: 0,
  page: defaultPage
};

// Danh sách các trường cần bỏ qua khi kiểm tra sự thay đổi của defaultValues
const excludedFields = ['limit', 'offset', 'page'];

const BusinessListingComponent = ({ jobConfig, citiesConfig }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [params, setParams] = useState(defaultValues);
  const [loading, setLoading] = useState(false);
  const [organizations, setOrganizations] = useState([]);
  const [pagination, setPagination] = useState({
    rowPerPage: limit,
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
    if (!isMobile) {
      fetchOrganizations(params);
    }
  }, [
    params.partner_types.length,
    params.org_type_ids.length,
    params.org_size_ids.length,
    params.sort_type
  ]);

  //-----------------------Functions-----------------------
  // Function lấy danh sách doanh nghiệp
  const fetchOrganizations = async params => {
    setLoading(true);
    const newParams = {
      ...params,
      offset: (params.page - 1) * limit,
      limit: limit
    };
    // Gọi API lấy danh sách doanh nghiệp
    const resp = await orgServices.getOrganizationList(newParams);

    if (resp.success) {
      setOrganizations(resp.data);
      setPagination({ ...pagination, totalRows: resp.data.total });
    } else {
      toast.error(resp.error?.message);
    }
    setLoading(false);
    console.log('ninh');
  };

  const onPageChange = async newPage => {
    await fetchOrganizations({
      ...params,
      page: newPage
    });

    window.scroll(0, 0);
  };

  // Function kiểm tra giá trị hiện tại có khác với giá trị mặc định không
  const isDefaultValuesChanged = currentValues => {
    // Kiểm tra nếu currentValues không tồn tại
    if (!currentValues) return false;

    // So sánh từng property, bỏ qua các trường trong excludedFields
    return Object.keys(defaultValues)
      .filter(key => !excludedFields.includes(key)) // Lọc bỏ các trường không cần so sánh
      .some(key => {
        const initialValue = defaultValues[key];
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
            {organizations.total > limit ? `1-${limit}` : organizations.total}{' '}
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
          defaultValues={defaultValues}
          fetchData={fetchOrganizations}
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
