import styled from 'styled-components';
import { device } from 'styles/break-points';

export const UserMenuWrapper = styled.div`
  display: ${props => (props.show ? 'block' : 'none')};

  position: absolute;
  right: 0;
  margin-top: 6px;
  z-index: 10;
  background-color: #fff;
  box-shadow: 0px 1px 4px 0px #00000033;
  width: 300px;
  height: 500px;
  border-radius: 16px;
  overflow: hidden;

  > .scroll {
    overflow-y: auto;
    height: 100%;

    &::-webkit-scrollbar {
      width: 5px;
    }

    &::-webkit-scrollbar-track {
      background: #dadcdf;
      border-left: 2px solid white;
      border-right: 2px solid white;
    }

    &::-webkit-scrollbar-thumb {
      background: #b1b3b5;
      border-radius: 8px;
      background-clip: padding-box;
    }
  }
`;

export const MenuWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: flex-end;
  padding: 0;
  margin: 0;
  height: 40px;

  ${device.down.lg`
    display: none;
    flex: 0;
  `};
`;

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 16px;
  height: 100%;
`;

export const TopbarWrapper = styled.div`
  position: relative;
`;

export const TopbarIcon = styled.span`
  height: 40px;
  width: 40px;
  border-radius: 40px;
  padding: 8px;
  background-color: #ecedef;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

export const DropdownWrapper = styled.div`
  position: relative;
`;

export const UserMenuItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;

  .avatar {
    width: 40px;
    height: 40px;

    img {
      height: 100%;
      width: 100%;
      object-fit: cover;
      border-radius: 50%;
    }
  }
`;

export const LineVertical = styled.div`
  width: 1px;
  height: 100%;
  background-color: ${props => props.color};
`;

export const WrapperTooltip = styled.div`
  display: flex;
  position: relative;
`;

export const Tooltip = styled.div`
  background: #454749;
  padding: 6px;
  border-radius: 4px;
  position: absolute;
  bottom: -45px;
  right: 3px;
  width: 177px;
  z-index: 1;
  line-height: 13.8px;
  text-align: center;
  span {
    font-family: Arial;
    font-size: 12px;
    color: #ffffff;
    font-weight: 400;
  }

  &::before {
    content: ' ';
    width: 6px;
    height: 8px;
    background-color: var(--cement-darker);
    border: solid transparent;
    position: absolute;
    clip-path: polygon(50% 0, 100% 100%, 0 100%);
    right: 30px;
    top: -11px;
  }
`;
