import { Resources } from '@/resources';
import { device } from '@/styles/break-points';

import styled from 'styled-components';

export const WrapperOnboard = styled.div`
  display: flex;
  display: grid;
  grid-template-columns: auto 400px;
  position: relative;
  gap: 24px;
  ${device.down.lg`
   grid-template-columns: 100%;
   gap: 16px;
  `}
`;

const IconVerified = `${Resources.images.staticUrl}/images/manage-organization/verify-icon.svg`;
export const LeftDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  .item {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
    .sub-title {
      font-size: 14px;
      line-height: 21px;
      font-weight: 700;
    }
  }
  .description {
    font-size: 14px;
    line-height: 21px;
    font-weight: 400;
    display: flex;
    flex-direction: row;
    width: 100%;
    gap: 8px;
    .icon {
      width: 24px;
      height: 24px;
      background: url(${IconVerified}) no-repeat center;
    }
    &.bold {
      font-weight: 700;
    }
  }
`;

export const ImageDescription = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  position: relative;
  top: -39px;
  img {
    @media screen and (max-width: 1200px) {
      width: 300px;
      height: 300px;
    }
    ${device.down.sm`
     width: 240px;
     height: 240px;
  `}
  }
  ${device.down.lg`
   top: 0px;
  position: initial;
  `}
`;

export const WrapperButton = styled.div`
  width: 100%;
  display: flex;
  background-color: var(--state-white);
  ${device.down.lg`
    position: fixed;
    bottom: 0px;
    justify-content: center;
    align-items: center;
    left: 0;
    padding: 12px 16px 16px;
    box-shadow: 0px 1px 4px 0px rgba(0, 0, 0, 0.20);
   }
  `}
  > button {
    width: 100%;
  }
`;
