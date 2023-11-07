import { Constant, Resources } from '@/resources';
import { getMissingFields, toastUnimplementFeature } from '@/utils/common';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Button, ButtonVariant } from '../form';
import { jobServices, userServices } from '@/services';
import { storage } from '@/browser/storage';
import { WarningAddField } from '@/components/listing/jobseeker/style';

export const PersonalInfoDefaultWapper = styled.div`
  display: flex;
  padding: 16px;
  color: #fff;
  gap: 10px;
  align-items: center;
`;

export const JobseekerWrapper = styled.div`
  padding: 16px 12px 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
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

export const JobseekerHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  span.full-name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }
`;

export const Avatar = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 80px;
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

const ViewCount = styled.div`
  height: 24px;
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 2px 0;

  .icon {
    width: 16px;
    height: 16px;
    background: url('/icons/jobseeker-eye.svg') center no-repeat;
  }

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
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

export const JobseekerInfo = ({ self, jobseeker, jobConfig, citiesConfig }) => {
  const router = useRouter();
  const avatar = self?.image_url || Resources.images.defaultAvatar;

  const getJobNames = (job_types = []) =>
    job_types.map(id => getJobName(id)).join(', ');

  const getJobName = id => jobConfig?.job_types?.find(i => i.id === id)?.name;

  const onViewProfile = () => {
    router.push(Resources.pages.jobseeker);
  };

  const getCityName = () => {
    if (jobseeker.locations) {
      const city = citiesConfig[jobseeker.locations[0]];

      if (city?.parent > 0) {
        return citiesConfig[city.parent]?.name;
      } else {
        return city?.name;
      }
    }
  };

  return (
    <JobseekerWrapper>
      <JobseekerHeader>
        <Avatar src={avatar} alt="avatar" />
        <span className="full-name">{self?.full_name || self.phone}</span>
      </JobseekerHeader>

      <JobseekerContent onClick={onViewProfile}>
        <Info>
          <span className="full-name">Hồ sơ của tôi</span>
          {jobseeker ? (
            <>
              {jobseeker.is_satisfied ? (
                <GoodCandidate>
                  <span className="icon" />
                  <span className="title">Hồ sơ tốt</span>
                </GoodCandidate>
              ) : (
                <WarningAddField>
                  <span className="icon" />
                  <span className="name">{`Thêm ${getMissingFields(
                    jobseeker.missing_fields
                  )} thông tin để đạt hồ sơ tốt`}</span>
                </WarningAddField>
              )}

              <RenderInfo
                location={getCityName()}
                getJobNames={getJobNames}
                jobseeker={jobseeker}
              />
            </>
          ) : (
            <CreateJobseekerLink href={Resources.pages.createJobseeker}>
              Bạn chưa có hồ sơ - Tạo ngay
            </CreateJobseekerLink>
          )}
        </Info>

        <JobseekerArrowButton />
      </JobseekerContent>
    </JobseekerWrapper>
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
  width: 20px;
  height: 16px;
  background-color: #bf1d28;
  color: #fff;
  border-radius: 8px;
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

const PersonalMenuItem = ({ menu, self, authorized, config }) => {
  const router = useRouter();

  const [totalUnread, setTotalUnread] = useState(0);
  const [isActive, setIsActive] = useState(router.pathname);
  const isCandidates = menu.code === Constant.candidates;

  useEffect(() => {
    if (isCandidates) {
      getBadge();
    }
  }, []);

  const getBadge = async () => {
    const res = await jobServices.getUnread();
    if (res.success) {
      setTotalUnread(res.data.total);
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
      setIsActive(item.url);
    }
  };

  if (menu.auth_type == '' || menu.auth_type == self?.auth_type) {
    return (
      <>
        {menu.action == 'link' ? (
          <PersonalMenuTitle
            onClick={() => onClickMenuItem(menu)}
            className={isActive == menu.url && 'active'}
          >
            <span className="label">
              <img
                alt="icon"
                src={
                  isActive == menu.url
                    ? `/icons/personal/${menu.code}_active.svg`
                    : menu.icon_url
                }
              />
              <span>{menu.name}</span>
              {isCandidates && totalUnread > 0 && (
                <NotiNum>{totalUnread}</NotiNum>
              )}
            </span>

            {isActive == menu.url ? (
              <img
                alt="icon"
                src="/icons/personal-arrow-right-blue.svg"
                width={16}
                height={16}
              />
            ) : (
              <img
                alt="icon"
                src="/icons/personal-arrow-right.svg"
                width={16}
                height={16}
              />
            )}
          </PersonalMenuTitle>
        ) : (
          <PersonalMenuTitle onClick={onLogout}>
            <span className="label">
              <img alt="icon" src={menu.icon_url} />
              <span>{menu.name}</span>
            </span>
            <img
              alt="icon"
              src="/icons/personal-arrow-right.svg"
              width={16}
              height={16}
            />
          </PersonalMenuTitle>
        )}
      </>
    );
  }
  return <></>;
};

export const MenuGroup = ({ self, items, title, authorized, config }) => {
  return (
    <div>
      <MenuGroupTitle>
        <span>{title}</span>
      </MenuGroupTitle>
      <div>
        {items?.map(item => (
          <PersonalMenuItem
            key={item.id}
            menu={item}
            self={self}
            authorized={authorized}
            config={config}
          />
        ))}
      </div>
    </div>
  );
};
