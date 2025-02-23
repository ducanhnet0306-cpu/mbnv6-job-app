import styled, { css } from 'styled-components';
import { Container } from 'components/common';
import { device } from 'styles/break-points';

/* Content Styled */
const ContentWrapper = styled(Container)`
  background-color: var(--state-white);
  @media screen and (min-width: 992px) {
    ${props =>
      props.more
        ? css`
            max-height: ${props =>
              props?.maxHeightDesktop ? props.maxHeightDesktop : '848'}px;
          `
        : ''}
  }
  @media screen and (max-width: 992px) {
    ${props =>
      props.more
        ? css`
            max-height: ${props =>
              props?.maxHeightMobile ? props.maxHeightMobile : '848'}px;
          `
        : ''}
  }

  padding: 16px;
  overflow: hidden;
  > div {
    * {
      font-family: Arial !important;
      font-size: 14px;
    }
    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      margin: 16px 0 10px 0;
      font-weight: bold;
      line-height: 1.42857;
    }
    h1,
    h2,
    h1 > *,
    h2 > * {
      font-size: 18px !important;
    }
    h3,
    h3 > * {
      font-size: 16px !important;
    }
    ul,
    ol {
      padding-left: 16px;
      margin-bottom: 16px;
    }
    p {
      margin: 0;
    }
    img {
      max-width: 100% !important;
      height: auto !important;
    }
  }
  &:after {
    content: '';
    width: 100%;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 1) 31.36%
    );
    position: absolute;
    height: 30px;
    bottom: 0;
    ${props => (props.more ? '' : 'display:none;')};
  }

  ${device.up.lg`
    padding-bottom: 34px;
    border-radius: 12px;
  `}
  ${device.down.lg`
    padding: 16px 16px 34px 16px;
    
  `}
`;
const ButtonContentWrapper = styled(Container)`
  width: 100%;
  height: 30px;
  display: flex;
  justify-content: center;
  position: relative;
  top: -30px;
  background-color: ${props =>
    props.more ? 'rgba(251,251,254,0.7)' : 'var(--state-white)'};
  ::after {
    content: '';
    width: 100%;
    position: absolute;
    display: ${props => (props.more ? 'unset' : 'none')};
    height: 95px;
    left: 0;
    top: ${props => (props.more ? '-95px' : '0')};
    background-color: rgba(251, 251, 254, 0.7);
  }
  ${device.up.lg`
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
  `}
`;
const ButtonBlock = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
  width: 100px;

  span {
    color: var(--rug-default);
    font-size: 14px;
    padding: 0 8px;
  }
  img.icon-close {
    transform: rotate(180deg);
  }
`;

/* Content Container */
export const ButtonMoreWrapper = ({ more, setMore }) => {
  return (
    <ButtonContentWrapper more={more}>
      <ButtonBlock onClick={() => setMore(!more)}>
        <span>{more ? 'Mở rộng' : 'Thu nhỏ'}</span>
        <img
          className={more ? '' : 'icon-close'}
          src={'/icons/chevron-down.svg'}
          alt=""
          width={12}
          height={12}
        />
      </ButtonBlock>
    </ButtonContentWrapper>
  );
};
export const Content = ({ data, more, maxHeightDesktop, maxHeightMobile }) => {
  return (
    <ContentWrapper
      more={more}
      maxHeightDesktop={maxHeightDesktop}
      maxHeightMobile={maxHeightMobile}
    >
      <div dangerouslySetInnerHTML={{ __html: data.footer }} />
    </ContentWrapper>
  );
};
