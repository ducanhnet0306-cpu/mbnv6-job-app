import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import styled from 'styled-components';
import { Resources } from '@/resources';
import { Button } from '@/components/common/form';
import { JobseekerBox } from '@/components/jobseeker-box';
import { useRouter } from 'next/navigation';
import { useAsPath } from '@/hooks/use-as-path';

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
    width: 300px;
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

export const AccountManageWrapper = styled.div`
  display: flex;
  gap: 8px;
  background-color: var(--blue-lightest);
  padding: 16px;

  img {
    width: 44px !important;
    height: 44px !important;
    flex-shrink: 0;
  }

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
  citiesConfig,
  setOpenLogin,
  setStep,
  setReturnUrl
}) => {
  const router = useRouter();
  const asPath = useAsPath();

  const {
    state: {
      user: { jobseeker }
    }
  } = useAppContext();

  const avatar = self?.image_url || Resources.images.defaultAvatar;

  const onLogin = () => {
    setOpenLogin(true);
    setStep('login');
    setReturnUrl(window.location.href);
  };

  return (
    <JobseekerWrapper>
      {!authorized && (
        <Button
          variant={'outlineGray'}
          onClick={() => {
            router.push(Resources.mbnPages.login(asPath));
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
            sourceCode="vln-cv-detail"
          />
        </>
      )}
    </JobseekerWrapper>
  );
};
