import styled, { css } from 'styled-components';
import { Container } from '@/components/common';
import { device } from '@/styles/break-points';

/* Content Styled */
const ContentWrapper = styled(Container)`
  background-color: var(--state-white);
  ${props =>
    props.more &&
    css`
      max-height: 400px;
      ${device.down.lg`
        max-height: 450px; 
      `}
    `}

  padding: 16px;
  overflow: hidden;
  ${props =>
    props.isHome &&
    css`
      ${device.up.lg`
    max-width: 1240px;
  `};
    `}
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
    background-color: var(--state-white);
    position: absolute;
    height: 40px;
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
  height: 40px;
  display: flex;
  justify-content: center;
  position: relative;
  top: -40px;
  background-color: var(--state-white);
  margin-top: 10px;
  ${props =>
    props.isHome &&
    css`
      ${device.up.lg`
    max-width: 1240px;
  `};
    `}
  ${device.up.lg`
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
  `}
`;
const ButtonBlock = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 0 16px;
  z-index: 1;
  span {
    color: var(--rug-default);
    font-size: 14px;
    padding: 0 8px;
    font-weight: 400;
  }
  img.icon-close {
    transform: rotate(180deg);
  }
`;

/* Content Container */
export const ButtonMoreWrapper = ({ more, setMore, isHome }) => {
  return (
    <ButtonContentWrapper more={more} isHome={isHome}>
      {more && (
        <div className="top-[-69px] rounded-xl w-full h-[109px] absolute bg-[linear-gradient(183deg,rgba(251,251,253,0)_2.35%,rgba(251,251,253,0.8)_38.39%,#FBFBFD_71.84%)]"></div>
      )}
      <ButtonBlock onClick={() => setMore(!more)}>
        <span>{more ? 'Mở rộng' : 'Thu gọn'}</span>

        <img
          className={more ? '' : 'icon-close'}
          src={'/icons/24/chevron-down-blue.svg'}
          alt=""
          width={24}
          height={24}
        />
        <div className="bg-[linear-gradient(183deg,rgba(251,251,253,0)_2.35%,rgba(251,251,253,0.8)_38.39%,#FBFBFD_71.84%)]"></div>
      </ButtonBlock>
    </ButtonContentWrapper>
  );
};
export const Content = ({ data, more, isHome }) => {
  return (
    <ContentWrapper more={more} isHome={isHome}>
      <div dangerouslySetInnerHTML={{ __html: data.footer }} />
    </ContentWrapper>
  );
};
