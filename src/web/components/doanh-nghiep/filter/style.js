import { LineHR } from '@/components/common';
import { device } from '@/styles/break-points';
import styled from 'styled-components';
import FilterRadio from './radio';
import { Constant } from '@/resources';
import FilterInput from './input';
import FilterCheckbox from './checkbox';

export const BusinessFilterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #ecedef;
  width: 363px;

  ${device.down.md`
    width: 100%;
    border: none;
    padding: 0;
    gap: 12px;
  `}
`;

export const ButtonFilterMobile = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid #084ab9;
  border-radius: 4px;
  padding: 6px 0;
  > span {
    font-weight: 600;
    font-size: 14px;
    line-height: 21px;
    color: #084ab9;
  }

  ${device.up.md`
    display: none;
  `}
`;

export const FooterWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
`;

export const BusinessFilterMobileWrapper = styled.div`
  padding: 12px 16px 34px 16px;
`;

export const ResetButton = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;

  span {
    font-size: 15px;
    line-height: 22.5px;
    color: ${props => (props.disabled ? '#00000026' : '#084ab9')};
  }
`;

const FilterCommon = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const BusinessFilterCommon = ({
  onChangeCheckbox,
  onChangeRadio,
  onChangeInput,
  params,
  jobConfig,
  cities,
  showDevice = 'pc-only',
  fetchData
}) => {
  const isActiveMulti = (option, name) => {
    return params[name].includes(option.id);
  };

  const isActive = (option, name) => {
    return params[name] === option.id;
  };

  return (
    <FilterCommon className={showDevice}>
      <FilterInput
        title={'Địa điểm'}
        placeholder={'Nhập tỉnh thành'}
        onChange={onChangeInput}
        suggestData={cities}
        params={params}
        name={'location'}
        fetchData={fetchData}
      />
      <LineHR />
      <FilterCheckbox
        data={Constant.business_types}
        title={'Loại doanh nghiệp'}
        isActive={isActiveMulti}
        onChange={onChangeCheckbox}
        params={params}
        name="partner_types"
      />
      <LineHR />
      <FilterCheckbox
        data={jobConfig.org_industries}
        title={'Lĩnh vực'}
        isActive={isActiveMulti}
        onChange={onChangeCheckbox}
        params={params}
        name="org_type_ids"
        isCount={true}
        isShowMore={true}
        slice={5}
      />
      <LineHR />
      <FilterCheckbox
        data={jobConfig.org_sizes}
        title={'Quy mô'}
        isActive={isActiveMulti}
        onChange={onChangeCheckbox}
        params={params}
        name="org_size_ids"
        isCount={true}
        isShowMore={true}
        slice={4}
      />
      <LineHR />
      <FilterRadio
        data={Constant.business_sort_types}
        title={'Sắp xếp theo'}
        isActive={isActive}
        onChange={onChangeRadio}
        name="sort_type"
      />
    </FilterCommon>
  );
};
