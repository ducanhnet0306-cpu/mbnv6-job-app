import { Constant } from '@/resources';
import { useEffect, useState } from 'react';
import { getResultFilter } from '../style';
import { device } from '@/styles/break-points';

const { styled } = require('styled-components');

export const FilterWrapper = styled.div`
  display: flex;
  gap: 16px;
  width: 100%;

  ${device.down.md`
    flex-direction: column;
  `}
`;

export const FilterLeft = styled.div`
  display: flex;
  gap: 16px;
  margin: 0 auto;
`;

export const FilterRight = styled.div`
  width: 100%;
  max-width: 578px;
`;

export const FilterItemAccess = styled.div`
  display: flex;
  align-items: center;
`;

const FilterMainWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid #000000;
  border-radius: 8px;
  background: var(--state-white);
  cursor: pointer;
  height: 40px;
  width: 100px;

  span {
    font-size: 14px;
    line-height: 20px;
  }

  ${props =>
    props.count &&
    `
    background: #EDF8FC;
    color: #0C7699;
    border: 1px solid #A1D6E7;
  `}
`;

const FilterIcon = styled.div`
  background: url('/icons/filter-icon.svg') center center no-repeat;
  width: 20px;
  height: 20px;

  ${props =>
    props.count &&
    `
    background: url('/icons/filter-icon-blue.svg') center center no-repeat;
  `}
`;

const FilterSubWrapper = styled.div`
  width: 280px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid #ecedef;
  border-radius: 8px;
  padding: 16px 8px;
  cursor: pointer;
`;

const FilterSubContent = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  span {
    font-size: 14px;
    line-height: 20px;
    color: #64646d;
  }
`;

const LocationIcon = styled.div`
  background: url('/icons/location-icon.svg') center center no-repeat;
  width: 20px;
  height: 20px;
`;

const ArrowDown = styled.div`
  background: url('/icons/chevron-down.svg') center center no-repeat;
  width: 20px;
  height: 20px;
`;

export const FilterContainer = styled.div`
  background-color: var(--state-white);
  padding: 12px 0px 12px 0px;
`;

export const CountRecordStyle = styled.span`
  position: absolute;
  right: -8px;
  top: -8px;
  width: 16px;
  height: 16px;
  background: red;
  color: var(--state-white);
  font-weight: 700;
  font-size: 12px;
  line-height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const FilterMain = props => {
  const { handleClick, count } = props;

  return (
    <>
      <FilterMainWrapper onClick={handleClick} count={count ? true : false}>
        <FilterIcon count={count ? true : false}></FilterIcon>
        <span>Bộ lọc</span>
        {count == 0 ? null : <CountRecordStyle>{count}</CountRecordStyle>}
      </FilterMainWrapper>
    </>
  );
};

export const FilterSub = props => {
  const { handleClick, item, resultsFilter, recordFilter, filterConfig } =
    props;

  const [resultsFilterSub, setResultsFilterSub] = useState(resultsFilter);
  const [label, setLabel] = useState('');

  useEffect(() => {
    let recordTemp = { ...recordFilter };
    const qs = recordTemp;
    getResultFilter(qs, setResultsFilterSub);
  }, [recordFilter]);

  useEffect(() => {
    updateLabel(
      resultsFilterSub?.filters,
      item,
      filterConfig,
      recordFilter,
      setLabel,
      true
    );
  }, [resultsFilterSub, recordFilter]);

  return (
    <>
      <FilterSubWrapper onClick={handleClick}>
        <FilterSubContent>
          <LocationIcon />
          <span>Đặc điểm: </span>
          {label ? label : 'Toàn quốc'}
        </FilterSubContent>

        <ArrowDown />
      </FilterSubWrapper>
    </>
  );
};

export const updateLabel = (
  filters,
  item,
  listFilter,
  recordFilter,
  setLabel,
  isTotal
) => {
  let v = isTotal
    ? ''
    : item.input == Constant.filters.input.group
    ? item.group_name
    : item.label;

  if (typeof filters !== 'undefined' && filters[item.field]) {
    v = filters[item.field].value;
    if (
      item.input == Constant.filters.field.district &&
      recordFilter &&
      listFilter
    ) {
      item.dependents?.forEach(id => {
        if (filters[listFilter.filters[id].field]) {
          v = filters[listFilter.filters[id].field].value;
        }
      });
    }
  }
  if (setLabel) setLabel(v);
  if (
    item.field == Constant.filters.field.sort &&
    !recordFilter[Constant.filters.field.sort]
  ) {
    setLabel(item.items[0].name);
  }

  if (item.field == Constant.filters.field.salary) {
    if (recordFilter.salary?.name) {
      setLabel(recordFilter.salary.name);
    }
  }

  return v;
};
