import styled, { css } from 'styled-components';
import { device } from 'styles/break-points';

export const UserMenuWrapper = styled.div`
  display: ${props => (props.show ? 'block' : 'none')};

  position: absolute;
  right: 0;
  margin-top: 6px;
  z-index: 20;
  background-color: #fff;
  box-shadow: 0px 1px 4px 0px #00000033;
  width: 300px;
  border-radius: 16px;
  overflow: hidden;

  > .scroll {
    overflow-y: auto;
    height: calc(500px - 52px);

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

  .btn-switch {
    max-width: 171px;
    height: 40px;

    span {
      font-size: 15px;
      font-weight: 700;
      line-height: 22.5px;
    }
  }
`;

export const Tooltip = styled.div`
  background: #454749;
  padding: 6px;
  border-radius: 4px;
  position: absolute;
  bottom: -52px;
  right: 12px;
  width: 177px;
  z-index: 5;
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

export const TabWrapper = styled.div`
  position: relative;
  display: flex;
  width: 100%;

  @keyframes beat {
    0% {
      color: #b1b3b5;
      border-bottom: 1px solid #b1b3b5;
    }
    100% {
      color: #084ab9;
      border-bottom: 1px solid #084ab9;
    }
  }

  .active {
    border-bottom: 1px solid #084ab9;
    color: #084ab9;
  }

  .active:focus {
    animation: beat 0.25s ease-in-out;
  }
`;

export const BadgeHot = styled.div`
  position: absolute;
  top: 0px;
  right: 0px;

  font-size: 10px;
  color: #ffffff;
  line-height: 15px;
  font-weight: 700;

  padding: 0px 4px;
  background-color: #bf1d28;
  border-radius: 8px;
  border: 1px solid white;
`;

export const TabItem = styled.div`
  width: 50%;
  text-align: center;
  padding: 16px 8px;
  border-bottom: 1px solid #b1b3b5;
  font-size: 13px;
  font-weight: 700;
  line-height: 19.5px;
  color: #b1b3b5;
  cursor: pointer;
  transition: all ease-in 0.25;
`;

export const ButtonSale = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  border-radius: 8px;
  border: 1px solid #d14200;
  padding: 8px 12px;
  cursor: pointer;
  flex: none;

  > span {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    color: #d14200;
    white-space: nowrap;
  }

  > img {
    width: 100%;
    height: 100%;
  }
`;

export const Badge = styled.div`
  background-color: #b63013;
  border-radius: 40px;
  padding: 0px 2px;
  text-align: center;
  font-size: 10px;
  font-weight: 700;
  line-height: 14px;
  color: #ffffff;
`;

export const WrapperButtonRight = styled.div`
  display: flex;
  flex-direction: row;
  gap: 16px;
`;
