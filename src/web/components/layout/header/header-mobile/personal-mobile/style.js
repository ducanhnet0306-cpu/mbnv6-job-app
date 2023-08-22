import styled from 'styled-components';
import { useRouter } from 'next/router';
import { Constant, Resources } from 'resources';
import { Button } from 'components/common/form';
import { device } from 'styles/break-points';
import Link from 'next/link';
import { useEffect, useState } from 'react';
// import { jobApi } from "apis/job-api";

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

export const PersonalInfoDefaultWapper = styled(PersonalInfoWapper)`
  align-items: center;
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

export const PersonalMenu = styled.div`
  padding: 14px 8px 20px 8px;
  ${device.down.md`
    padding-bottom: 60px;
  `}
  ${device.down.sm`
    padding-bottom: 20px;
  `}
  background-color: var(--state-white);
`;

const PersonalMenuTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  border-bottom: 1px solid var(--cement-lighter);
  position: relative;
  :hover {
    background-color: var(--lightest);
  }
  a {
    width: 100%;
    display: flex;
    justify-content: space-between;
    position: relative;
    padding: 10px 20px 10px 42px;
    font-weight: 400;
    color: var(--cement-darker);
    display: flex;
    &:hover {
      color: var(--cement-darker);
    }
    .label {
      position: relative;
    }
  }
  p {
    padding: 10px 0px 10px 44px;
    font-weight: 400;
    color: var(--cement-darker);
  }
  ::after {
    content: '';
    position: absolute;
    width: 24px;
    height: 24px;
    opacity: 0.8;
    background: url(${props => props.iconUrl}) no-repeat center;
    left: 12px;
    top: 7px;
  }
  ::before {
    content: '';
    position: absolute;
    width: 16px;
    height: 16px;
    opacity: 0.6;
    background: url(${Resources.icon
        .staticUrl}/images/icon/16/arrow/right/lineal.svg)
      no-repeat center;
    right: 12px;
    top: 12px;
  }
`;
const BadgeNew = styled.span`
  font-size: 10px;
  color: #ffffff;
  border-radius: 4px;
  padding: 0px 8px;
  background-color: #bf1d28;
  margin-right: 36px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const NotiNum = styled.div`
  position: absolute;
  font-size: 10px;
  color: #ffffff;
  border-radius: 50%;
  padding: 0px 6px;
  width: 20px;
  height: 20px;
  background-color: #ff424e;
  top: -6px;
  right: -24px;
  text-overflow: ellipsis;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PersonalLogoutTitle = styled(PersonalMenuTitle)`
  ::before {
    display: none;
  }
`;

const PersonalBtnWapper = styled.div`
  display: flex;
  justify-content: center;
  padding: 24px 0px 10px 0px;
  width: 100%;
  button {
    cursor: pointer;
  }
  button:first-child {
    margin-right: 10px;
    span {
      font-size: 16px;
      font-weight: 700;
      color: var(--rug-default);
    }
  }
`;
export const SocialWrapper = styled.div`
  display: flex;
`;

export const AccountManageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 10px;
  p {
    font-weight: 400;
    font-size: 14px;
    margin: 6px 0 12px;
  }

  h5 {
    font-size: 14px;
    font-weight: bolder;
  }
  .social-wrapper {
    display: flex;
    align-items: center;
    margin-right: 16px;
    span {
      text-decoration: underline;
      font-size: 14px;
      margin-left: 8px;
    }
    .small {
      width: 15px;
      height: 15px;
    }
    img {
      width: 20px;
      height: 20px;
    }
    &:last-child {
      margin-left: 16px;
      margin-right: 0;
    }
  }
`;

export const PersonalButtons = () => {
  const router = useRouter();
  return (
    <PersonalBtnWapper>
      <Button
        type="submit"
        colorStyle="primary-outline"
        onClick={() => {
          router.push(Resources.pages.register);
        }}
      >
        <span>Đăng ký</span>
      </Button>
      <Button
        type="submit"
        colorStyle="primary"
        onClick={() => {
          router.push(Resources.pages.login);
        }}
      >
        <span>Đăng nhập</span>
      </Button>
    </PersonalBtnWapper>
  );
};

export const PersonalMenuItem = ({ menu, setIsActiveLogout, self }) => {
  const [totalUnread, setTotalUnread] = useState(0);
  const isCandidates = menu.code == Constant.candidates;

  useEffect(() => {
    if (isCandidates) {
      getBadge();
    }
  }, []);

  const getBadge = async () => {
    const res = {}; // await jobApi.getUnread()
    if (res.success) {
      setTotalUnread(res.response.total);
    }
  };
  if (menu.auth_type == '' || menu.auth_type == self.auth_type) {
    return (
      <>
        {menu.action == 'link' ? (
          <PersonalMenuTitle iconUrl={menu.icon_url}>
            <Link href={menu.url}>
              <>
                <span className="label">
                  {menu.name}
                  {isCandidates && totalUnread > 0 && (
                    <NotiNum>{totalUnread}</NotiNum>
                  )}
                </span>
                {isCandidates && <BadgeNew>Mới</BadgeNew>}
              </>
            </Link>
          </PersonalMenuTitle>
        ) : (
          <PersonalLogoutTitle
            iconUrl={menu.icon_url}
            onClick={() => setIsActiveLogout(true)}
          >
            <p>{menu.name}</p>
          </PersonalLogoutTitle>
        )}
      </>
    );
  }
  return <></>;
};
