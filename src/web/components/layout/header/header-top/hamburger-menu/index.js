import { device } from '@/styles/break-points';
import styled from 'styled-components';

const HamburgerMenuWrapper = styled.div`
  flex: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  background-color: var(--gray30);
  position: relative;
  display: flex;

  img {
    width: 16px;
    height: 16px;
    margin: auto;
  }

  ${device.up.lg`
    display: none;
  `}
`;

const HamburgerMenu = ({ config }) => {
  if (!config.mobile.header.showHamburgerMenu) {
    return null;
  }

  return (
    <HamburgerMenuWrapper config={config}>
      <img alt="Menu" src="/icons/hamburger.svg" />
    </HamburgerMenuWrapper>
  );
};

export default HamburgerMenu;
