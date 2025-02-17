import React from 'react';
import { BusinessFilterCommon, BusinessFilterWrapper } from './style';
import FilterInput from './input';
import { LineHR } from '@/components/common';

const BusinessFilter = ({ params, setParams, jobConfig }) => {
  const onChangeCheckbox = (name, value) => {
    const existedValueRemoved = params[name].filter(i => i !== value);
    if (params[name].includes(value)) {
      setParams({ ...params, [name]: existedValueRemoved });
    } else {
      if (params[name].length < 3) {
        setParams({ ...params, [name]: [...params[name], value] });
      }
    }
  };

  const onChangeRadio = (name, value) => {
    setParams({ ...params, [name]: value });
  };

  const onChangeInput = (name, value) => {
    setParams({ ...params, [name]: value });
  };

  return (
    <BusinessFilterWrapper>
      <FilterInput
        title={'Tìm doanh nghiệp'}
        placeholder={'Nhập tên doanh nghiệp'}
        onChange={() => onChangeInput('keyword')}
      />

      <LineHR />

      <BusinessFilterCommon
        params={params}
        onChangeCheckbox={onChangeCheckbox}
        onChangeRadio={onChangeRadio}
        onChangeInput={onChangeInput}
        jobConfig={jobConfig}
      />
    </BusinessFilterWrapper>
  );
};

export default BusinessFilter;
