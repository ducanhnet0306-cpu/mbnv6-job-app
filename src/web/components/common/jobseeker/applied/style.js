import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const AppliedWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #ffffff;
  margin: 0 24px 0 0;
  border-radius: 8px;
  padding: 16px;

  ${device.down.md`
    margin: 8px 0 0 0;
    border-radius: 0;
    padding: 0;
  `}
`;

export const AppliedHeader = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;

  ${device.down.md`
    padding-left: 12px;
    padding-top: 16px;
  `}
`;

export const AppliedList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  background-color: var(--state-white);

  ${device.down.md`
    padding: 0 12px;
    grid-template-columns: repeat(1, minmax(0, 1fr));
  `}
`;

export const ViewMoreWrapper = styled.div`
  align-self: center;
  margin-bottom: 16px;
`;

export const ViewMoreButton = styled.button`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  align-self: center;
  width: 250px;
  height: 40px;
  padding: 8px 16px;
  border-radius: 8px;
  background-color: var(--blue-lightest);
  color: var(--default);
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
`;
