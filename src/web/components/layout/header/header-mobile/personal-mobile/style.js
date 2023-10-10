import styled from 'styled-components';
import { Resources } from 'resources';
import { device } from 'styles/break-points';
// import { jobApi } from "apis/job-api";

export const HeaderWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 12px;
  height: 50px;
`;

export const PersonalWrapper = styled.div`
  position: fixed;
  width: 100%;
  height: 90%;
  top: 0px;
  left: 0px;
  background-color: var(--state-white);
  overflow-y: auto;
  display: ${props => (props.showPersonal ? 'block' : 'none')};
  z-index: -1;
  ${device.up.lg`
    display: none;
  `}
`;
export const PersonalInfoWapper = styled.div`
  padding: 12px 20px;
  border-top: 1px solid var(--cement-lighter);
  border-bottom: 8px solid var(--cement-lighter);
  display: flex;
  flex-direction: column;
`;

export const PersonalHeading = styled.div`
  display: flex;
  align-items: center;
`;

export const PersonalDetail = styled.div`
  margin-left: 10px;
  width: calc(100% - 80px);
  h6 {
    font-size: 16px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  p {
    font-size: 14px;
  }
`;
export const PersonalAvatar = styled.div`
  width: 72px;
  height: 72px;
  background-color: var(--cement-lighter);
  position: relative;
  border-radius: 50%;
  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
`;

export const PersonalAvatarDefault = styled(PersonalAvatar)`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 80px;
  min-width: 80px;
  height: 80px;
  position: relative;
  ::before {
    content: '';
    background: url(${Resources.icon.staticUrl}/images/icon/20/account.svg)
      no-repeat center;
    background-size: cover;
    opacity: 0.4;
    width: 36px;
    height: 36px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
`;
