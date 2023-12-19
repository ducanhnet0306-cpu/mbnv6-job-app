import { Constant, Resources } from '@/resources';
import { toastUnimplementFeature } from '@/utils/common';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import { Button, ButtonVariant } from '../form';
import { jobServices, userServices } from '@/services';
import { storage } from '@/browser/storage';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';

export const PersonalInfoDefaultWapper = styled.div`
  display: flex;
  padding: 16px;
  color: #fff;
  gap: 10px;
  align-items: center;
`;

export const JobseekerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;

  ${props =>
    props.auth &&
    css`
      padding: 8px 16px;
    `}
`;

export const JobseekerContent = styled.div`
  display: flex;
  cursor: pointer;
  gap: 8px;
  padding: 8px;
  border-radius: 8px;
  border: solid 1px #e4e8ea;
  box-shadow: 0px 2px 4px 0px #00000029;
`;

export const JobseekerUserInfo = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  span.full-name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000;
  }
`;

export const Avatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 224px;
  height: fit-content;

  span.full-name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }
`;

export const GoodCandidate = styled.div`
  height: 24px;
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 2px 0;

  .icon {
    width: 16px;
    height: 16px;
    background: url('/icons/jobseeker-good-profile.svg') center no-repeat;
  }

  .title {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;

    color: var(--default);
  }
`;

export const CreateJobseekerLink = styled(Link)`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--default);
`;

export const JobseekerArrowButton = styled.button`
  margin-left: auto;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: url('/icons/personal/arrow-button.svg') center no-repeat;
`;

const InfoWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

const JobTypesItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  .title {
    font-size: 12px;
    line-height: 18px;
    color: var(--gray70);
    width: 105px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .icon {
    width: 16px;
    height: 16px;
    background: url('/icons/job-icon-grey.svg') center no-repeat;
  }
`;

const LocationItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  .title {
    font-size: 12px;
    line-height: 18px;
    color: var(--gray70);
    width: 100px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .icon {
    width: 16px;
    height: 16px;
    background: url('/icons/location-icon-fill.svg') center no-repeat;
  }
`;

export const RenderInfo = ({ location, getJobNames, jobseeker }) => {
  return (
    <InfoWrapper>
      {jobseeker.job_types && (
        <JobTypesItem>
          <span className="icon"></span>
          <span className="title">{getJobNames(jobseeker.job_types)}</span>
        </JobTypesItem>
      )}

      {location && (
        <LocationItem>
          <span className="icon"></span>
          <span className="title">{location}</span>
        </LocationItem>
      )}
    </InfoWrapper>
  );
};

const ButtonWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  width: 100%;
`;

export const PersonalButtons = () => {
  const router = useRouter();

  return (
    <ButtonWrapper>
      <Button
        variant={ButtonVariant.solidBlue}
        mobileSize="medium"
        onClick={() => {
          router.push(Resources.mbnPages.login(Resources.pages.personal));
        }}
      >
        <span>Đăng nhập</span>
      </Button>
      <Button
        variant={ButtonVariant.outline}
        mobileSize="medium"
        onClick={() => {
          router.push(Resources.mbnPages.register);
        }}
      >
        <span>Đăng ký</span>
      </Button>
    </ButtonWrapper>
  );
};

const MenuGroupTitle = styled.div`
  background-color: #ecedef;
  padding: 7px 13px;
  height: 40px;

  span {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: #717171;
  }
`;

const PersonalMenuTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: solid 1px #ecedef;
  height: 48px;
  cursor: pointer;

  .label {
    display: flex;
    gap: 8px;
    align-items: center;

    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }

  &.active {
    background-color: #edf8fc;

    .label {
      color: #084ab9;
      font-weight: 700;
    }
  }
`;

const NotiNum = styled.div`
  display: flex;
  height: 16px;
  background-color: #bf1d28;
  color: #fff;
  border-radius: 8px;
  padding: 0.5px 4px;
  justify-content: center;
  align-items: center;

  font-size: 10px;
  font-weight: 700;
  line-height: 15px;
`;

const UNIMPLEMENT_MENUS = [
  'manage_listing',
  'saved_favorites',
  'saved_searches'
];

/** Map url MBN và VLN theo code-url. */
const MBN_VLN_MAPPINGS = {
  deposit: Resources.mbnPages.deposit,
  coupon: Resources.mbnPages.coupon,
  invoice: Resources.mbnPages.invoices,
  transaction: Resources.mbnPages.transactions,
  profile: Resources.mbnPages.profile,
  change_password: Resources.mbnPages.changePassword
};

export const JobseekerMenuItem = ({ menu, authorized, authType, config }) => {
  const {
    state: {
      user: { unread }
    },
    dispatch
  } = useAppContext();

  const router = useRouter();

  const [activeItem, setActiveItem] = useState(router.pathname);
  const isCandidates = menu.code === Constant.candidates;

  useEffect(() => {
    if (isCandidates) {
      getBadge();
    }
  }, []);

  const getBadge = async () => {
    const resp = await jobServices.getUnread();
    if (resp.success) {
      dispatch({
        type: userAction.SET_UNREAD,
        payload: { data: resp.data.total }
      });
    }
  };

  const onLogout = async () => {
    await userServices.logout();
    storage.removeCache(Constant.storageKey.token);

    // Redirect MB để logout, sau đó return VLN tùy theo config.auth:
    // config.auth = true --> về home,
    // config.auth != true --> về trang hiện tại.
    const returnPath = config?.auth ? '' : router.asPath;
    router.push(Resources.mbnPages.logout(returnPath));
  };

  const onClickMenuItem = item => {
    if (UNIMPLEMENT_MENUS.includes(item.code)) {
      toastUnimplementFeature();
      return;
    }

    if (item.is_auth && item.is_anonymous === false && !authorized) {
      router.push(Resources.mbnPages.login(router.asPath));
    } else {
      if (Object.keys(MBN_VLN_MAPPINGS).includes(item.code)) {
        const mbnUrl = MBN_VLN_MAPPINGS[item.code];
        if (typeof mbnUrl === 'function') {
          const url = mbnUrl({
            returnUrl: `${Resources.url.rootUrl}${router.asPath}`
          });
          router.push(url);
        } else {
          router.push(mbnUrl);
        }

        return;
      }

      router.push(item.url);
      setActiveItem(item.url);
    }
  };

  if (menu.auth_type && menu.auth_type !== authType) {
    return null;
  }

  const chatHandler = () => {
    window.open(Resources.pages.chat({ user_id: 0, classified_id: 0 }));
  };

  const renderLink = () => (
    <PersonalMenuTitle
      onClick={() => onClickMenuItem(menu)}
      className={activeItem == menu.url && 'active'}
    >
      <span className="label">
        <img
          alt="icon"
          src={
            activeItem == menu.url
              ? `/icons/personal/${menu.code}_active.svg`
              : menu.icon_url
          }
        />
        <span>{menu.name}</span>
        {isCandidates && unread > 0 && <NotiNum>{unread}</NotiNum>}
      </span>

      {activeItem == menu.url ? (
        <img
          alt="icon"
          src="/icons/personal-arrow-right-blue.svg"
          width={16}
          height={16}
        />
      ) : (
        <img alt="icon" src="/icons/arrow-right.svg" width={16} height={16} />
      )}
    </PersonalMenuTitle>
  );

  const renderChat = () => (
    <PersonalMenuTitle onClick={chatHandler}>
      <span className="label">
        <img alt="icon" src={menu.icon_url} />
        <span>{menu.name}</span>
      </span>
      <img alt="icon" src="/icons/arrow-right.svg" width={16} height={16} />
    </PersonalMenuTitle>
  );

  const renderLogout = () =>
    authorized && (
      <PersonalMenuTitle onClick={onLogout}>
        <span className="label">
          <img alt="icon" src={menu.icon_url} />
          <span>{menu.name}</span>
        </span>
      </PersonalMenuTitle>
    );

  const renderContent = () => {
    switch (menu.action) {
      case Constant.menu.action.link:
        return renderLink();

      case Constant.menu.action.chat:
        return renderChat();

      case Constant.menu.action.signOut:
        return renderLogout();

      default:
        return null;
    }
  };

  return <>{renderContent()}</>;
};

export const CardTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  h2.title {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000;
  }

  .view-button {
    flex: none;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: url('/icons/personal/arrow-button.svg') center no-repeat;
  }
`;

export const NoProfile = styled.p`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--default);
`;
