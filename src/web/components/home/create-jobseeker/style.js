import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const CreateJobseekerHomeWrapper = styled.div`
  display: flex;
  gap: 48px;
  align-items: center;
  justify-content: center;
  margin: 0 98.5px;

  ${device.down.md`
    flex-direction: column;
    margin: 24px 32px;
    gap: 24px;
  `}
`;

export const CreateJobseekerHomeContentTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 35%;

  .title {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;
  }

  .sub-title {
    font-size: 13px;
    line-height: 20px;
  }

  ${device.down.md`
    width: 100%;
  `}
`;

export const CreateJobseekerHomeContentBox = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  width: 75%;

  ${device.down.md`
    width: 100%;
    flex-wrap: nowrap;
    flex-direction: column;
  `}
`;

export const CreateJobseekerHomeList = styled.div`
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  border: 1px solid #808089;
  gap: 10px;
  padding: 24px;
  width: calc(50% - 8px);

  span {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;

    ${device.down.md`
      font-size: 13px;
      line-height: 19.5px;
      width: max-content;
    `}
  }

  ${device.down.md`
    flex-direction: row;
    align-items: center;
    width: 100%;
  `}
`;
