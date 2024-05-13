import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import { useRouter } from 'next/router';
import styled from 'styled-components';
import { Resources } from '@/resources';
import { Button, ButtonVariant } from '@/components/common/form';
import { JobseekerBox } from '@/components/jobseeker-box';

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
      background-color: var(--state-white);
      border-right: 1px solid var(--cement-lighter);
      border-bottom: 1px solid var(--cement-lighter);
      border-radius: 0 0 4px 0;
    }
    margin-right: 24px;
    width: 324px;
    flex: none;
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

export const AccountManageWrapper = styled.div`
  display: flex;
  gap: 8px;
  background-color: var(--blue-lightest);
  padding: 16px;

  .info {
    display: flex;
    flex-direction: column;
    gap: 4px;

    font-size: 14px;
    font-weight: 400;

    .title {
      font-weight: 700;
      line-height: 21px;
    }

    .name {
      font-size: 16px;
      line-height: 22px;
    }
  }
`;

export const SocialWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  a {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px;
    border-radius: 8px;

    background-color: #fff;
    font-size: 14px;
    line-height: 20px;

    img {
      width: 24px;
      height: 24px;
    }

    span {
      text-decoration: underline;

      &:hover {
        color: #084ab9;
      }
    }
  }
`;

const JobseekerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
`;

const JobseekerUserInfo = styled.div`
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

const Avatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
`;

const CardTitle = styled.div`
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

const NoProfile = styled.p`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--default);
`;

export const JobseekerInfo = ({
  authorized,
  self,
  jobConfig,
  citiesConfig
}) => {
  const router = useRouter();

  const {
    state: {
      user: { jobseeker }
    }
  } = useAppContext();

  const avatar = self?.image_url || Resources.images.defaultAvatar;

  return (
    <JobseekerWrapper>
      {!authorized && (
        <Button
          variant={ButtonVariant.outlineGray}
          onClick={() => {
            router.push(Resources.mbnPages.login(router.asPath));
          }}
        >
          <span>Đăng nhập</span>
        </Button>
      )}

      {authorized && (
        <>
          <JobseekerUserInfo>
            <Avatar src={avatar} alt="avatar" />
            <span className="full-name">{self?.full_name || self?.phone}</span>
          </JobseekerUserInfo>

          <JobseekerBox
            self={self}
            jobseeker={jobseeker}
            jobConfig={jobConfig}
            citiesConfig={citiesConfig}
            authorized={authorized}
            contentStyle={authorized ? null : { borderRadius: 0 }}
            noneJobseekerContent={
              <>
                <CardTitle>
                  <h2 className="title">Hồ sơ của tôi</h2>
                  <span className="view-button" />
                </CardTitle>
                <NoProfile>Bạn chưa có hồ sơ - Tạo ngay</NoProfile>
              </>
            }
          />
        </>
      )}
    </JobseekerWrapper>
  );
};
