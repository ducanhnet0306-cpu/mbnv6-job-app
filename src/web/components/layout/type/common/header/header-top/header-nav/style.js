import styled from 'styled-components';
import { device } from '@/styles/break-points';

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
      min-width: 40px;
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
  user-select: none;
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
