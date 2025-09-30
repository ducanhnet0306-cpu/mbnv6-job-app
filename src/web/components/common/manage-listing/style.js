import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const ManageListingContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 671px;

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
  width: 730px;
  overflow: hidden;

  .slick-track {
    &::before,
    &::after {
      display: none;
    }
  }
`;

export const BannerCoverWrapper = styled.div`
  width: 100%;
  height: 100%;
  > a {
    display: block;
    width: 100%;
    height: 100%;
  }
  img {
    width: 730px;
    height: 90px;
    border-radius: 4px;
  }
`;

export const BannerWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

export const BoxDescriptionPromotion = styled.div`
  display: flex;
  position: relative;
  border-radius: 8px;
  border: 1px solid #dddde3;
  background: #fff8ec;
  display: flex;
  justify-content: space-between;
  padding: 24px;
  ${device.down.lg`
    margin: auto 12px;
    flex-direction: column;
    padding: 8px 12px;
    margin-top: 12px;
  `};

  .content {
    font-size: 16px;
    font-weight: 400;
    line-height: 21px;
    ${device.down.lg`
      font-size: 12px;
   `};
  }
  .link-deposit {
    color: #084ab9;
    flex-basis: 118px;
    ${device.down.lg`
      padding-top: 4px;
      flex-basis: auto;
   `};
    display: flex;
    align-items: center;
    cursor: pointer;
    > a {
      font-size: 14px;
      color: #0671ca;
      font-weight: 700;
      ${device.down.md`
         font-size: 12px;
     `};
    }

    img {
      width: 20px;
      height: 20px;
      ${device.down.lg`
          width:16px;
          height:16px;
   `};
    }
  }
`;

export const ButtonClose = styled.span`
  position: absolute;
  width: 20px;
  height: 20px;
  margin: 0;
  background: url('/icons/20/x-circle.svg') no-repeat;
  border: none;
  right: -6px;
  top: -7px;
  cursor: pointer;
`;
