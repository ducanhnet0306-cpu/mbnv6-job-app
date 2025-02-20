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
  `}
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
  showDevice = 'pc-only'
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
