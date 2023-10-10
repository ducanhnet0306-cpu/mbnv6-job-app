import { device } from '@/styles/break-points';
import { useEffect, useState } from 'react';
import styled from 'styled-components';

export const CandidatesFilterContainer = styled.div`
  background-color: var(--state-white);
  padding: 12px 0px 12px 0px;

  ${device.down.lg`
    padding: 8px;
  `};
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
  }

  .content {
    font-size: 14px;
    line-height: 20px;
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

export const FilterSub = props => {
  const { handleCLick, valueDistrict, valueCity } = props;
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (valueCity) {
      if (valueDistrict) {
        setLabel(valueDistrict);
      } else {
        setLabel(valueCity);
      }
    }
  }, []);
  return (
    <>
      <FilterSubWrapper onClick={handleCLick}>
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
