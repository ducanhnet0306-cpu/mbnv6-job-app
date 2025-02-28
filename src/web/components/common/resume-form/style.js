import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

// Container chính của form
export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px 16px 24px 16px;
  border: solid 1px var(--gray30);
  border-radius: 8px;
  background-color: var(--state-white);
  position: relative;

  ${device.down.lg`
    margin-top:16px;
  `}

  ${props =>
    props?.isListing
      ? css`
          ${device.down.lg`
          margin-top:0px;
        `}
        `
      : css`
          ${device.up.lg`
           max-width:368px;
         `}
        `}
`;

// Phần tiêu đề của form
export const FormTitle = styled.div`
  font-size: 18px;
  line-height: 27px;
  font-weight: 400;
  b {
    font-weight: 700;
  }
`;

export const InputContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${props =>
    props.isListing &&
    css`
      flex-direction: row;
      flex-wrap: wrap;
    `}

  > div {
    width: 100%;
    max-width: 100%;

    ${props =>
      props.isListing &&
      css`
        @media screen and (min-width: 1015px) {
          width: 336px;
          max-width: 336px;
        }
      `}
  }
`;

export const WrapperButton = styled.div`
  display: flex;
  position: relative;

  ${props =>
    props.isListing &&
    !props.isOpenDetail &&
    css`
      @media screen and (min-width: 1015px) {
        position: absolute;
        bottom: 24px;
        right: 16px;
      }
    `}
`;
