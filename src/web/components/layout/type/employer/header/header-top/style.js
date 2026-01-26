import styled, { css } from 'styled-components';
import { device, size } from '@/styles/break-points';

/* Header Styled */
export const HeaderTopWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 40px;
  gap: 8px;
  height: 75px;

  @media (max-width: ${size.lg}px) {
    height: 57px;
    padding: 9.5px 12px;

    justify-content: ${props =>
      props.config.mobile.header.showSearch ||
      props.config.mobile.header.showBack ||
      props.config.mobile.header.showHamburgerMenu
        ? 'space-between'
        : 'center'};
  }

  ${props =>
    props.config.desktop.isListing &&
    css`
      ${device.down.lg`
        
        background-color: #ffffff;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        box-shadow: 0px 2px 2px 0px rgba(0, 0, 0, 0.08);
        transition: transform 0.3s ease-in-out;
        z-index: 100;
      `}
    `}
  @media (max-width: ${size.lg}px) {
    ${props => !props.isVisible && `transform: translateY(-100%);`}
  }
`;

export const BackIcon = styled.img`
  width: 20px;
  height: 20px;
  display: none;

  @media (max-width: ${size.lg}px) {
    display: ${props => (props.showBack ? 'block' : 'none')};
  }
`;

export const LogoWrapperEmployer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  cursor: pointer;

  display: ${props =>
    !props.config
      ? 'flex'
      : props.config.desktop?.header?.showLogo
      ? 'flex'
      : 'none'};

  img {
    width: 100%;
    height: 100%;
  }

  .title {
    font-size: 10px;
    line-height: 15px;
    color: #01163a;
  }

  @media (max-width: ${size.lg}px) {
    display: ${props =>
      !props.config
        ? 'flex'
        : props.config.mobile?.header?.showLogo
        ? 'flex'
        : 'none'};
  }
`;
