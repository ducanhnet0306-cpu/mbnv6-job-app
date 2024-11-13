import { CountRecordStyle } from '@/components/listing/filter/style';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const CandidatesFilterContainer = styled.div`
  background-color: var(--state-white);
  padding: 16px 24px;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow: hidden;

  ${device.down.lg`
    padding: 8px;
  `};
`;

const FilterSubWrapper = styled.div`
  position: relative;
  width: 204px;
  height: 40px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 8px;
  padding: 16px 8px;
  cursor: pointer;
  border: 1px solid #b1b3b5;

  ${device.down.md`
    width: 130px;
    height: 32px;
    padding: 4px;
  `}

  ${device.up.lg`
    justify-content: space-between;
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
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 65px;
    ${device.up.lg`
      width: 120px;
    `}
  }

  ${device.down.md`
    gap: 4px;
  `}
`;

const Icon = styled.div`
  background: url(${props => props.icon}) center center no-repeat;
  width: 24px;
  height: 24px;
`;

const ArrowDown = styled.div`
  background: url('/icons/chevron-down.svg') center center no-repeat;
  width: 20px;
  height: 20px;
`;

const Count = styled.div`
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: #bf1d28;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5px 6.5px;
  border-radius: 8px;

  font-family: Inter;
  font-size: 10px;
  font-weight: 700;
  line-height: 15px;
  color: #ffffff;
`;

export const FilterSub = props => {
  const { handleCLick, value, defaultValue, icon, count = 0 } = props;

  return (
    <>
      <FilterSubWrapper onClick={handleCLick}>
        <FilterSubContent>
          <Icon icon={icon} />
          <span className="content">{value ? value : defaultValue}</span>
        </FilterSubContent>

        <ArrowDown />
        {count > 0 && <Count>{count}</Count>}
      </FilterSubWrapper>
    </>
  );
};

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

const CloseIcon = styled.div`
  width: 20px;
  height: 20px;
  background: url('/icons/close-icon.svg') center center no-repeat;
  z-index: 51;
  cursor: pointer;
`;

export const SelectedFilter = props => {
  const { item, handleClick, label, onDeleteSelected } = props;
  return (
    <>
      {label?.name && (
        <SelectedWrapper>
          <SelectedItem onClick={handleClick}>{label.name}</SelectedItem>
          <CloseIcon onClick={() => onDeleteSelected(item)} />
        </SelectedWrapper>
      )}
    </>
  );
};

const FilterMainWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid #b1b3b5;
  border-radius: 8px;
  background: var(--state-white);
  cursor: pointer;
  height: 40px;
  width: fit-content;
  padding: 0 8px;

  span {
    font-size: 14px;
    line-height: 20px;
  }

  /* ${props =>
    props.count &&
    `
    background: #EDF8FC;
    color: #0C7699;
    border: 1px solid #A1D6E7;
  `} */

  ${device.down.md`
    height: 32px;
  `}
`;

const FilterIcon = styled.div`
  /* background: ${props =>
    props.count
      ? `url('/icons/filter-icon-blue.svg') center center no-repeat`
      : `url('/icons/filter-icon.svg') center center no-repeat`}; */
  background: url('/icons/filter-icon-fill-grey.svg') center center no-repeat;
  width: 20px;
  height: 20px;
  padding: 10px;
`;

export const FilterMainCandidate = props => {
  const { handleClick, count } = props;
  const {
    state: { common }
  } = useAppContext();

  return (
    <>
      <FilterMainWrapper onClick={handleClick} count={count ? true : false}>
        <FilterIcon count={count ? true : false}></FilterIcon>
        {common.isMobile ? <span>Lọc</span> : <span>Lọc ứng viên</span>}
        {count == 0 ? null : <CountRecordStyle>{count}</CountRecordStyle>}
      </FilterMainWrapper>
    </>
  );
};

export const FilterRight = styled.div`
  width: 100%;
  max-width: 422px;

  .slick-arrow {
    width: 32px !important;
    height: 32px !important;
  }

  .slick-track {
    display: flex !important;
    margin: 0 !important;
  }

  .slick-next {
    right: -16px;
  }

  .slick-prev {
    left: -16px;
  }

  ${device.down.md`
    max-width: 542px;
  `}
`;

export const FilterTitleWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  .title {
    font-family: Arial;
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;
  }

  ${device.down.lg`
    display: none !important;
  `}
`;
