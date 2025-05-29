import { device } from '@/styles/break-points';
import { getSortValues, sortData } from '@/utils/candidate';
import styled from 'styled-components';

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

  ${device.down.lg`
    width: 100%;
    
  `}
`;

export const CandidatesContent = styled.div`
  display: flex;
  flex-direction: column;
  background: #fff;
  padding: 24px 20px;
  gap: 16px;
  border-radius: 0px 0px 8px 8px;

  ${device.down.lg`
    padding: 16px 16px 24px 16px ;
    border-radius: 0px;
  `}

  .pagination-wrapper {
    display: flex;
    justify-content: center;
  }
`;

const SortWrapper = styled.div`
  display: flex;
  flex-direction: ${props => props.flexDirection};
  gap: 16px;

  ${device.down.md`
    gap: 10px;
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
  &[aria-disabled='true'] {
    cursor: not-allowed;
  }
  .sort-title {
    font-weight: 700;
  }

  > img {
    width: 20px;
    height: 20px;
  }

  ${device.down.md`
    font-size: 12px;
    line-height: 18px;
  `}
`;

export const SortFilterCandidate = ({ flexDirection, params, setParams }) => {
  const sortValue = getSortValues(params?.sort || 0);

  const handleClickOption = item => {
    let value = item.value;
    const isActive = sortValue.includes(item.id);
    value = isActive ? valueChange(item.value) : 1;
    setParams({ ...params, sort: value });
  };

  const valueChange = value => {
    switch (value) {
      case 0:
        return 2;
      case 2:
        return 0;
      default:
        return 0;
    }
  };
  return (
    <SortWrapper flexDirection={flexDirection}>
      <SortItem>
        <span className="sort-title">Sắp xếp theo:</span>
      </SortItem>

      {sortData.map(item => {
        const disabled = sortValue?.length == 1 && sortValue[0] == item.id;
        return (
          <SortItem
            key={item.id}
            onClick={() => !disabled && handleClickOption(item)}
            aria-disabled={disabled}
          >
            {sortValue?.includes(item.id) ? (
              <img src="/icons/checkbox-icon-active.svg" alt="" />
            ) : (
              <img src="/icons/checkbox-icon.svg" alt="" />
            )}

            <span className="sort-content">{item.label}</span>
          </SortItem>
        );
      })}
    </SortWrapper>
  );
};

export const ListingTitle = styled.div`
  margin-bottom: 25px;
  ${device.down.lg`
    padding: 0 8px;
     margin-bottom: 16px;
  `}

  h1 {
    font-size: 24px;
    font-weight: 700;
    line-height: 36px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    color: var(--cement-darkest);

    ${device.down.md`
      font-size: 18px;
      line-height: 27px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
      white-space: unset;
    `}
  }
`;

export const ContentSEO = styled.div`
  display: flex;
  flex-direction: column;
`;
export const TopWrapper = styled.div`
  display: grid;
  grid-template-columns: 100%;

  ${device.down.lg`
      grid-template-columns: 100%;
      grid-template-rows: auto;
        & > :first-child {
        order: 2;
        }
        & > :last-child {
        order: 1;
        }
  `}
`;
