import styled from 'styled-components';
import { Resources } from '@/resources';
// import { jobApi } from "apis/job-api";

export const HeaderWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 12px;
  height: 50px;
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

export const ShowTitle = styled.div`
  text-align: center;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  padding: 0 16px;
`;

export const TitleBottom = styled.div`
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translate(-50%);
  white-space: nowrap;

  span {
    font-family: Arial;
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
  }

  .title {
    color: #808089;
  }

  .link {
    color: #0671ca;
    cursor: pointer;
  }
`;

export const BadgeHot = styled.div`
  position: absolute;
  top: 0px;
  right: 6px;

  font-size: 10px;
  color: #ffffff;
  line-height: 15px;
  font-weight: 700;

  padding: 0px 4px;
  background-color: #bf1d28;
  border-radius: 8px;
  border: 1px solid white;
`;
