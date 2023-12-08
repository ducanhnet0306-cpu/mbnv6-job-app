import { filterServices } from '@/services';
import styled from 'styled-components';
import { device } from 'styles/break-points';

export const ListingContent = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
`;

export const ListingMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: ${props => (props.showDetail ? '100%' : '749px')};
  width: 100%;

  ${device.down.lg`
    max-width: 100%;
  `}
`;

export const ListingSidebar = styled.div`
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.lg`
    display: none;
  `}
`;

export const ListingTitleWrapper = styled.div`
  margin-bottom: 16px;
  ${device.down.lg`
    padding: 0 8px;
  `}

  h2 {
    font-size: 18px;
    line-height: 27px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    font-weight: 700;
    color: var(--cement-darkest);
  }
`;

export const getResultFilter = async (qs, setResultFilter) => {
  const res = await filterServices.getFilterValues(qs);
  if (res.success) {
    let result = res.data;
    setResultFilter(result);
  }
};
