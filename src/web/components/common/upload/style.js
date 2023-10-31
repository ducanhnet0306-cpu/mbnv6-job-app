import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const UploadImageWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 0px;

  ${device.down.lg`
        width: 100%
    `}
`;

export const Label = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
`;

export const Tips = styled.div`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
`;

export const ImageWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  padding-top: 8px;

  > div {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    padding-top: 8px;
    justify-content: center;
  }

  ${device.down.md`
    margin-left: 4px;
  `}
`;
