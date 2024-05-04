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
  gap: 16px;
`;

const SortWrapper = styled.div`
  display: flex;
  flex-direction: ${props => props.flexDirection};
  gap: 16px;

  ${device.down.md`
    gap: 8px;
  `}
`;

const SortItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  line-height: 21px;
  font-weight: 400;
  cursor: pointer;
  pointer-events: ${props => props.isPointEvent && 'none'};

  .sort-title {
    font-weight: 700;
  }

  ${device.down.md`
    font-size: 12px;
    line-height: 18px;
  `}
`;

export const SortFilterCandidate = ({
  flexDirection,
  params,
  setParams,
  sortAll
}) => {
  const { sort_types } = params;

  const handleClickOption = item => {
    let newValues = [];
    if (sort_types.includes(item.id)) {
      newValues = sort_types.filter(i => i !== item.id);
    } else {
      newValues = [...sort_types, item.id];
    }

    setParams({ ...params, sort_types: newValues });
  };

  const isActive = item => {
    return sort_types?.includes(item.id);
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
          isPointEvent={sort_types?.includes(sortAll) && item.id !== sortAll}
        >
          {sort_types?.includes(sortAll) && item.id !== sortAll ? (
            <img src="/icons/checkbox-icon-active-disable.svg" alt="" />
          ) : isActive(item) ? (
            <img src="/icons/checkbox-icon-active.svg" alt="" />
          ) : (
            <img src="/icons/checkbox-icon.svg" alt="" />
          )}

          <span className="sort-content">{item.label}</span>
        </SortItem>
      ))}
    </SortWrapper>
  );
};

export const CandidateTotalViewWrapper = styled.div`
  display: flex;
  padding: 16px 24px;
  background-color: var(--state-white);
  border-radius: 4px;
  gap: 16px;

  ${device.down.md`
    flex-direction: column;
    padding: 16px 8px;
    align-items: center;
  `}
`;

export const OptionsBuyView = styled.div`
  display: flex;
  gap: 16px;

  ${device.down.md`
    gap: 4px;
  `}
`;

export const OptionsItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 6px;
  background-color: #dcf4fd;
  padding: 3px;
  cursor: pointer;

  .content-view {
    font-family: Arial;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #084ab9;
    white-space: nowrap;

    ${device.down.md`
      font-size: 10px;
      font-weight: 400;
    `}
  }

  .badge-discount {
    font-size: 10px;
    font-weight: 700;
    line-height: 15px;
    color: #ffffff;

    background-color: #bf1d28;
    border-radius: 8px;
    padding: 0.5px 3px;
  }
`;
