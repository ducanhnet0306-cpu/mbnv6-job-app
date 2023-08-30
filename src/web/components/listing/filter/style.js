import { Constant } from '@/resources';
import { useEffect, useState } from 'react';
import { getResultFilter } from '../style';
import { device } from '@/styles/break-points';
import { styled } from 'styled-components';
import { useAppContext } from '@/context';
import { convertObjectToParam } from '@/utils/common';

export const FilterWrapper = styled.div`
  display: flex;
  gap: 36px;
  width: 100%;

  ${device.down.md`
    flex-direction: column;
    gap: 10px;
  `}
`;

export const FilterLeft = styled.div`
  display: flex;
  gap: 16px;
  margin: 0 auto;

  ${device.down.md`
    gap: 10px;
  `}
`;

export const FilterRight = styled.div`
  width: 100%;
  max-width: 578px;

  .slick-arrow {
    width: 32px !important;
    height: 32px !important;
  }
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

  ${device.down.md`
    width: 64px;
    height: 32px;
  `}
`;

const FilterIcon = styled.div`
  background: url('/icons/filter-icon.svg') center center no-repeat;
  width: 20px;
  height: 20px;
  padding: 10px;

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

  ${device.down.md`
    width: 270px;
    height: 32px;
  `}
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

  ${device.down.lg`
    padding: 8px;
  `};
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
  const {
    state: { common }
  } = useAppContext();

  return (
    <>
      <FilterMainWrapper onClick={handleClick} count={count ? true : false}>
        <FilterIcon count={count ? true : false}></FilterIcon>
        {common.isMobile ? <span>Lọc</span> : <span>Bộ lọc</span>}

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
    const qs = convertObjectToParam(recordTemp);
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
          <span>Địa điểm: </span>
          {label ? label : 'Toàn quốc'}
        </FilterSubContent>

        <ArrowDown />
      </FilterSubWrapper>
    </>
  );
};

/** Selected filter component */
const SelectedWrapper = styled.div`
  position: relative;
  margin-right: 8px;
  background: #f4f3f6;
  width: max-content;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9.5px 8px 9.5px 8px;
`;

const SelectedItem = styled.div`
  &::after {
    content: '';
    position: absolute;
    inset: 0px;
    z-index: 1;
    cursor: pointer;
  }
`;

const CLoseIcon = styled.div`
  width: 20px;
  height: 20px;
  background: url('/icons/close-icon.svg') center center no-repeat;
  z-index: 51;
  cursor: pointer;
`;

export const SelectedFilter = props => {
  const {
    item,
    handleClick,
    recordFilter,
    setRecordFilter,
    resultsFilter,
    filterConfig
  } = props;

  const [resultsSelectedFilter, setResultsSelectedFilter] =
    useState(resultsFilter);
  const [label, setLabel] = useState('');

  /** Effects */
  useEffect(() => {
    let recordTemp = { ...recordFilter };
    const qs = convertObjectToParam(recordTemp);
    getResultFilter(qs, setResultsSelectedFilter);
  }, [recordFilter]);

  useEffect(() => {
    updateLabel(
      resultsSelectedFilter?.filters,
      item,
      filterConfig,
      recordFilter,
      setLabel,
      true
    );
  }, [resultsSelectedFilter, recordFilter]);

  //** Functions */
  const deleteRecordFilter = () => {
    let temp = { ...recordFilter };
    let field = item.field;
    delete temp[field];

    setRecordFilter(temp);
  };

  return (
    <>
      {label && (
        <SelectedWrapper>
          <SelectedItem onClick={handleClick}>{label}</SelectedItem>
          <CLoseIcon onClick={deleteRecordFilter}></CLoseIcon>
        </SelectedWrapper>
      )}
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
      item.input == Constant.filters.input.group &&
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

  return v;
};
