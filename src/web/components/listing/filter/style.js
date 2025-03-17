import { Constant } from '@/resources';
import { useMemo } from 'react';
import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const FilterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 12px;

  ${props =>
    props.isGap
      ? `${device.down.md`
        flex-direction: column;
        gap: 10px;
      `}`
      : `${device.down.md`
        flex-direction: column;
      `}`}
`;

export const FilterLeft = styled.div`
  display: flex;
  gap: 12px;

  ${device.down.md`
    gap: 10px;
  `}
`;

export const FilterRight = styled.div`
  width: 100%;
  max-width: 846px;

  .slick-arrow {
    width: 32px !important;
    height: 32px !important;
  }

  .slick-track {
    display: flex !important;
    margin: 0 !important;
  }

  ${device.down.lg`
    .slick-arrow {
      display: none !important;
    }
  `}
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
  background: ${props =>
    props.count
      ? `url('/icons/filter-icon-blue.svg') center center no-repeat`
      : `url('/icons/filter-icon.svg') center center no-repeat`};
  width: 20px;
  height: 20px;
  padding: 10px;
`;

const FilterSubWrapper = styled.div`
  width: 280px;
  height: 40px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 8px;
  padding: 16px 8px;
  cursor: pointer;

  ${device.down.md`
    width: max-content;
    height: 32px;
  `}

  ${device.up.lg`
    justify-content: space-between;
    border: 1px solid #ecedef;
  `}
`;

const FilterSubContent = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  .title {
    font-size: 14px;
    line-height: 20px;
    color: #64646d;
    white-space: nowrap;
  }

  .content {
    font-size: 14px;
    line-height: 20px;
    white-space: nowrap;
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

export const CountRecordStyle = styled.div`
  position: absolute;
  right: -8px;
  top: -8px;
  padding: 0.5px 6.5px;
  background: #bf1d28;
  color: var(--state-white);
  font-family: Inter;
  font-weight: 700;
  font-size: 10px;
  line-height: 15px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const WrapperSlideFilter = styled.div`
  width: 100%;
  max-width: 846px;

  .slick-arrow {
    width: 32px !important;
    height: 32px !important;
  }

  .slick-track {
    display: flex !important;
    margin: 0 !important;
  }

  ${device.down.lg`
    .slick-arrow {
      display: none !important;
    }
  `}
`;

export const FilterMain = props => {
  const { handleClick, count } = props;

  return (
    <>
      <FilterMainWrapper onClick={handleClick} count={count ? true : false}>
        <FilterIcon count={count ? true : false}></FilterIcon>
        <span className="mobile-only">Lọc</span>
        <span className="pc-only">Bộ lọc</span>

        {count == 0 ? null : <CountRecordStyle>{count}</CountRecordStyle>}
      </FilterMainWrapper>
    </>
  );
};

export const FilterSub = props => {
  const { handleClick, item, resultsFilter, recordFilter, filterConfig } =
    props;

  const label = useMemo(
    () =>
      updateLabel(
        resultsFilter?.filters,
        item,
        filterConfig,
        recordFilter,
        null,
        true
      ),
    [resultsFilter, recordFilter]
  );

  return (
    <>
      <FilterSubWrapper onClick={handleClick}>
        <FilterSubContent>
          <LocationIcon />
          <span className="title">Địa điểm: </span>
          <span className="content">{label ? label : 'Toàn quốc'}</span>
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

  ${device.down.lg`
    height: 32px;
  `}
`;

const SelectedItem = styled.div`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;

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
    filterConfig,
    sortValue
  } = props;

  const label = useMemo(
    () =>
      updateLabel(
        resultsFilter?.filters,
        item,
        filterConfig,
        recordFilter,
        null,
        true
      ),
    [resultsFilter, recordFilter]
  );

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
