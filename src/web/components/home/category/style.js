import styled from 'styled-components';
import { device, size } from 'styles/break-points';

export const CategoryWrapper = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px 24px;
  background-color: #fff;
  border-radius: 16px;

  ${device.down.lg`
    padding: 16px 8px;
    gap: 8px;
    justify-content: space-around;
    border-radius: 0;
  `}
`;

export const CardCategory = styled.div`
  width: 303px;
  height: 96px;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 32px;
  border-radius: 8px;
  position: relative;

  .icon-background {
    position: absolute;
    width: 88px;
    height: 55px;
    border-radius: 20px 20px 0 0;
    bottom: 0;
    left: 24px;
  }

  img {
    z-index: 1;
    width: 72px;
    height: 72px;
  }

  &.job {
    background-color: #ffc5b9;

    .icon-background {
      background-image: linear-gradient(#e97a7a, #ffc5b900);
    }
  }

  &.candidate {
    background-color: #cee9ff;

    .icon-background {
      background-image: linear-gradient(#95ccfa, #cee9ff00);
    }
  }

  &.company {
    background-color: #d4fbcb;

    .icon-background {
      background-image: linear-gradient(#95e484, #d4fbcb00);
    }
  }

  span {
    font-weight: 700;
    font-size: 18px;
    line-height: 27px;
    color: #212325;
  }

  @media (max-width: ${size.lg}px) {
    width: 108px;
    height: 118px;
    flex-direction: column;
    padding: 8px;
    gap: 8px;

    .icon-background {
      bottom: unset;
      left: unset;
      top: 0;
      width: 80px;
      height: 52px;
    }

    &.job .icon-background {
      background: url('/icons/bg-job-cat.svg') no-repeat center;
    }

    &.candidate .icon-background {
      background: url('/icons/bg-candidate-cat.svg') no-repeat center;
    }

    &.company .icon-background {
      background: url('/icons/bg-company-cat.svg') no-repeat center;
    }

    img {
      width: 60px;
      height: 60px;
    }

    span {
      font-size: 14px;
      line-height: 16.8px;
      text-align: center;
    }
  }
`;
