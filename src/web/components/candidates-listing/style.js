import { device } from '@/styles/break-points';
import styled from 'styled-components';
import { sortData } from './data';
import { useState } from 'react';

export const ListingContent = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
`;

export const ListingMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

export const CandidatesContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: var(--employer-container-width);

  ${device.down.lg`
    width: 100%;
  `}
`;

export const CandidatesContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.lg`
    gap: 0
  `}
`;

const SortWrapper = styled.div`
  display: flex;
  flex-direction: ${props => props.flexDirection};
  gap: 16px;
`;

const SortItem = styled.div`
  display: flex;
  gap: 4px;
  font-size: 14px;
  line-height: 21px;
  font-weight: 400;
  cursor: pointer;
  pointer-events: ${props => props.isPointEvent && 'none'};

  .sort-title {
    font-weight: 700;
  }
`;

export const SortFilterCandidate = ({ flexDirection }) => {
  const [selectedOption, setSelectedOption] = useState({});

  const handleClickOption = item => {
    setSelectedOption(item);

    if (selectedOption.id === item.id) {
      setSelectedOption({});
    }
  };

  return (
    <SortWrapper flexDirection={flexDirection}>
      <SortItem>
        <span className="sort-title">Sắp xếp theo:</span>
      </SortItem>

      {sortData.map(item => (
        <SortItem
          key={item.id}
          onClick={() => handleClickOption(item)}
          isPointEvent={
            selectedOption.id !== item.id && selectedOption.id === 0
          }
        >
          {selectedOption.id === item.id ? (
            <img src="/icons/checkbox-icon-active.svg" alt="" />
          ) : selectedOption.id === 0 ? (
            <img src="/icons/checkbox-icon-active-disable.svg" alt="" />
          ) : (
            <img src="/icons/checkbox-icon.svg" alt="" />
          )}

          <span className="sort-content">{item.label}</span>
        </SortItem>
      ))}
    </SortWrapper>
  );
};
