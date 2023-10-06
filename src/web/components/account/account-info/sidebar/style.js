import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import styled from 'styled-components';
import Avatar from './avatar';
import { Constant } from '@/resources';
import Link from 'next/link';
import { Button } from '@/components/common/form';
import { toCommas } from '@/utils/common';
import { jobServices } from '@/services';

const displayPC = `
  ${device.up.lg`
    display: block;
  `}
`;

const displayMobile = `
  ${device.down.lg`
    display: block;
  `}
`;

export const AccountInfoContentLeft = styled.div`
  display: none;
  ${device.up.lg`
    .wrapper {
      padding: 16px 0 0;
      background-color: var(--state-white);
      border-right: 1px solid var(--cement-lighter);
      border-bottom: 1px solid var(--cement-lighter);
      border-radius: 0 0 4px 0;
    }
    margin-right: 16px;
    width: 257px;
  `}

  ${device.down.lg`
    flex: 1;
    margin-top: 20px;
    padding: 16px 0 0;
    width: 100%;
  `}
  ${props => (props.displayPC ? displayPC : null)};
  ${props => (props.displayMobile ? displayMobile : null)};
`;

export const AccountInfoDetailMenuWrapper = styled.div`
  ${device.down.md`
    display: none;
  `}
`;

// AccountInfoDetailProfile
const AccountInfoDetailProfileWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const AccountInfoDetailProfileHeading = styled.div`
  ${device.down.lg`
    display: flex;
    flex-direction: column;
    align-items: center;
  `}
  padding: 0 12px 8px;
  h6 {
    font-size: 16px;
    font-weight: 700;
    padding-top: 8px;
    max-width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  button {
    cursor: pointer;
    span {
      font-weight: 400;
      font-size: 16px;
    }
  }
  .posting {
    display: none;
  }
  .joined {
    margin-bottom: 8px;
    font-size: 14px;
  }
  ${device.down.md`
    .posting {
      max-width: 200px;
      display: flex;
      margin-bottom: 8px;
    }
  `}
`;

const AccountInfoWrapper = styled.div`
  ${device.down.lg`
    display: none;
  `}
  border-top: 1px solid #F1F2F3;
  border-bottom: 8px solid #f4f4f4;
  padding: 8px 12px;
  color: var(--cement-darkest);
  h5 {
    font-style: normal;
    font-weight: 700;
    font-size: 15px;
  }
  .info-wrapper {
    display: flex;
    align-items: center;
    width: 100%;
    justify-content: space-between;
    .title {
      font-weight: 400;
      font-size: 15px;
    }
    .price {
      font-weight: 700;
    }
  }
  .expired {
    font-weight: 400;
    font-size: 12px;
  }
`;

export const AccountInfoDetailProfile = props => {
  const { data, uploadAvatar, isActive, setIsActive, spinner } = props;

  const {
    state: {
      user: { self }
    }
  } = useAppContext();
  const [account, setAccount] = useState({ user_type_id: 0 });
  const router = useRouter();

  //   useEffect(() => {
  //     getAccount();
  //   }, [self]);

  //   const getAccount = async () => {
  //     const resp = await userApi.getAccount();
  //     if (resp.success) {
  //       setAccount(resp.response);
  //     }
  //   };

  if (!data) return <></>;
  return (
    <AccountInfoDetailProfileWrapper>
      <AccountInfoDetailProfileHeading>
        <Avatar dataImage={data.image_url} />
        <h6>{data.full_name ? data.full_name : data.phone}</h6>
        {data.created_display && (
          <span className="joined">Tham gia từ {data.created_display}</span>
        )}
        <Button
          className="posting"
          onClick={() => {
            router.push(Resources.pages.post);
          }}
        >
          <span>Đăng tin</span>
          {/* <IconEdit /> */}
        </Button>
      </AccountInfoDetailProfileHeading>
      <AccountInfoWrapper>
        <h5>Số dư tài khoản</h5>
        <div className="info-wrapper">
          <p className="title">Tài khoản chính:</p>
          <p className="price">{toCommas(account?.account_amount)}</p>
        </div>
        <div className="info-wrapper">
          <p className="title">Khuyến mãi:</p>
          <p className="price">{toCommas(account?.account_bonus)}</p>
        </div>
        <p className="expired">
          (Hạn sử dụng: {account.account_expired_display})
        </p>
      </AccountInfoWrapper>
    </AccountInfoDetailProfileWrapper>
  );
};

const AccountInfoDetailMenuTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  position: relative;
  height: 48px;
  border-bottom: 1px solid var(--cement-lighter);
  :hover {
    background-color: var(--blue-lightest);
  }
  a {
    display: flex;
    width: 100%;
    padding: 10px 30px 10px 42px;
    color: var(--cement-darker);
    justify-content: space-between;
    align-items: center;
    position: relative;
    color: #454749;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    height: 100%;
  }
  p {
    padding: 10px 0px 10px 42px;
    color: var(--cement-darker);
    display: block;
  }
  ::after {
    content: '';
    position: absolute;
    width: 24px;
    height: 24px;
    opacity: 0.8;
    background: url(${props => props.iconUrl}) no-repeat center;
    left: 12px;
    top: 10px;
  }
  ::before {
    content: '';
    position: absolute;
    width: 16px;
    height: 16px;
    opacity: 0.6;
    background: url('/icons/arrow-right.svg') center center no-repeat;
    right: 12px;
    top: 16px;
  }
  :last-child {
    ::before {
      display: none;
    }
  }
  &.active {
    background-color: var(--blue-lightest);
    a {
      color: #084ab9;
      font-weight: 700;
      font-size: 14px;
      line-height: 21px;
    }
  }

  .label {
    position: relative;
  }
`;

const BadgeNew = styled.span`
  font-size: 10px;
  color: #ffffff;
  border-radius: 4px;
  padding: 0px 8px;
  background-color: #bf1d28;
  pointer-events: none;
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

export const AccountInfoDetailMenuItem = ({ menu, setIsActiveLogout }) => {
  const router = useRouter();
  const [active, setActive] = useState(router.pathname);
  const [countRecruiterUnread, setCountRecruiterUnread] = useState(0);

  const isCandidates = menu.code == Constant.candidates;

  useEffect(() => {
    if (isCandidates) {
      getBadge();
    }
  }, []);

  const getBadge = async () => {
    const res = await jobServices.getUnread();
    if (res.success) {
      setCountRecruiterUnread(res.data);
    }
  };

  return (
    <>
      {menu.action == 'link' ? (
        <AccountInfoDetailMenuTitle
          iconUrl={menu.icon_url}
          className={active == menu.url ? 'active' : ''}
          onClick={() => setActive(menu.url)}
        >
          <Link href={menu.url}>
            <>
              <span className="label">
                {menu.name}
                {isCandidates && countRecruiterUnread > 0 && (
                  <NotiNum>{countRecruiterUnread}</NotiNum>
                )}
              </span>
              {isCandidates && <BadgeNew>Mới</BadgeNew>}
            </>
          </Link>
        </AccountInfoDetailMenuTitle>
      ) : (
        <AccountInfoDetailMenuTitle
          iconUrl={menu.icon_url}
          onClick={() => setIsActiveLogout(true)}
        >
          <p>{menu.name}</p>
        </AccountInfoDetailMenuTitle>
      )}
    </>
  );
};

export const AccountManageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  background-color: var(--blue-lightest);
  padding: 8px;
  border-top: 8px solid var(--cement-lightest);
  font-size: 16px;
  color: #212325;
  h5 {
    font-weight: 700;
  }
  h6 {
    font-size: 16px;
  }
  .social-wrapper {
    display: flex;
    align-items: center;
    margin-top: 4px;
    span {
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
  }
`;

export const SocialWrapper = styled.div`
  span {
    text-decoration: underline;

    &:hover {
      color: #084ab9;
    }
  }
`;
