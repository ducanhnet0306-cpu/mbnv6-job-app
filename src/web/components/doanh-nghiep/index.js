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

// Danh sách các trường cần bỏ qua khi kiểm tra sự thay đổi của defaultValues
const excludedFields = ['limit', 'offset'];

const BusinessListingComponent = ({ jobConfig, citiesConfig }) => {
  const [params, setParams] = useState(defaultValues);
  const [loading, setLoading] = useState(false);
  const [organizations, setOrganizations] = useState([]);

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
          citiesConfig={citiesConfig}
          disabled={disabled}
          defaultValues={defaultValues}
        />
      </BusinessListingWrapper>
    </>
  );
};

export default BusinessListingComponent;
