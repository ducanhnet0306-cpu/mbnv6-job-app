const { device } = require('@/styles/break-points');
const { default: styled } = require('styled-components');

export const HamburgerMenuWrapper = styled.div`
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
