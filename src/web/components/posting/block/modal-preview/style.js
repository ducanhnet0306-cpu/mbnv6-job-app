import { device, size } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const ContentWrapper = styled.div`
  ${device.down.md`
    margin-bottom: 76px;
  `}
`;

export const JobHeaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  background-color: var(--state-white);
  border-radius: 8px;
  position: relative;

  ${device.down.lg`
    border-radius: 0;
    box-shadow: 0px 4px 8px 0px #00000014;
    padding: 16px;
  `}
`;

export const JobHeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const DetailCompany = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  max-width: calc(100% - 28px);

  img.avatar {
    border: solid 1px #ecedef;
    border-radius: 50%;
  }

  span.company-name {
    font-family: system-ui;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    color: #212325;
  }

  ${device.up.lg`
    display: none;
  `}
`;

export const PostTitle = styled.h1`
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #000;

  ${device.down.lg`
    font-size: 15px;
    line-height: 23px;
  `}
`;

export const PostSalary = styled.div`
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #bf1d28;

  ${device.down.lg`
    font-size: 15px;
    line-height: 23px;
  `}
`;

export const JobLocationAndTime = styled.div`
  display: flex;
  gap: 8px 16px;
  max-width: 447px;
  flex-wrap: wrap;

  .item {
    display: flex;
    gap: 2px;
    align-items: center;

    img {
      width: 16px;
      height: 16px;
    }

    span {
      font-size: 13px;
      font-weight: 400;
      line-height: 20px;
      color: var(--gray70);
    }
  }
`;

export const Buttons = styled.div`
  position: absolute;
  display: flex;
  gap: 16px;
  right: 16px;
  bottom: 24px;

  .default {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: var(--gray30);
    display: flex;

    > img {
      margin: auto;
      width: 24px;
      height: 24px;
    }
  }

  .share {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: #fff;
    border: solid 1px var(--default);
  }

  @media (max-width: ${size.lg}px) {
    margin-top: 16px;
    position: static;

    ${props =>
      props.isFixed &&
      css`
        position: fixed;
        bottom: 0;
        left: 0;
        padding: 8px 12px 28px;
        box-shadow: 0px 1px 4px 0px #00000033;
        margin: 0;
        background-color: #fff;
        width: 100%;
        z-index: 100;
      `}
  }
`;

export const JobBodyWrapper = styled.div`
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #fff;
  border-radius: 8px;

  ${device.down.lg`
    padding: 16px 16px 24px;
    border-radius: 0;
  `}
`;

export const JobBodyMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const ParameterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  background-color: var(--state-white);

  > h2 {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: var(--cement-darkest);
  }
`;

export const ParameterListWrapper = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 24px 16px;
`;

export const ParameterList = styled.div`
  display: flex;
  flex-flow: column;
  gap: 16px;
  width: calc(50% - 16px);

  ${device.down.lg`
    gap: 24px;
    width: 100%;
  `}
`;

export const ParameterItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  font-size: 14px;
  line-height: 21px;
  color: #000;

  .label {
    white-space: nowrap;
    &::after {
      content: ':';
    }
  }
`;

export const ParameterIcon = styled.span`
  width: 24px;
  height: 24px;
  scale: 0.8333;
  background: url('/images/category-desktop.png') center no-repeat;
  background-position: ${props =>
    `-${props.position?.x}px -${props.position?.y}px`};

  ${device.down.lg`
    background-image: url('/images/category-mobile.png');
  `};
`;

export const Divider = styled.div`
  flex: none;
  width: 100%;
  height: 1px;
  background-color: #ecedef;
`;

export const JobDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  h2.title {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
  }
`;

export const JobDescriptionContent = styled.div`
  overflow-wrap: break-word;
  word-break: break-word;
  text-align: justify;
  white-space: pre-line;
  font-size: 15px;
`;

export const DetailBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  > h3.title,
  h4.title {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
  }
`;
