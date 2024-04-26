import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const ManageListingContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 671px;
  ${device.up.lg`
    min-width: var(--employer-container-width);
  `}

  ${device.down.md`
    gap: 1px;
  `}
`;

export const WrapperNotFound = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  height: 353px;

  > div {
    img {
      width: 164px;
      height: 164px;
    }
  }

  button {
    width: 240px;
  }

  ${({ isMobile }) =>
    isMobile &&
    css`
      > div {
        img {
          margin-top: 0;
        }
      }
      height: 361px;
      button {
        width: 80%;
      }
    `}
`;

export const CandidatesMoreList = styled.div`
  display: flex;
  width: 100%;
  justify-content: center;

  ${device.up.lg`
    margin-top: 16px;
  `}

  ${({ mobile }) =>
    mobile &&
    css`
      justify-content: end;
    `}

  button {
    width: 240px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    line-height: 18px;
    font-size: 12px;
    background-color: #dcf4fd;
    color: #084ab9;
    font-weight: 700;
    ${({ mobile }) =>
      mobile &&
      css`
        background-color: transparent;
        width: auto;
        justify-content: end;
      `}
  }
`;

export const Banner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 16px;
`;
