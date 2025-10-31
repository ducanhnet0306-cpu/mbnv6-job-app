import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import styled, { css } from 'styled-components';
import { Button, ButtonVariant } from '../form';

export const JobseekerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;

  ${props =>
    props.auth
      ? css`
          padding: 8px 16px;
        `
      : css`
          box-shadow: 0px 4px 4px 0px #00000014;
        `}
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

export const CardTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;

  > a {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    border: 1px solid #084ab9;
    border-style: dashed;
    border-radius: 4px;
    background-color: #ecf6fe;
    padding: 14px 0;

    > span {
      font-weight: 700;
      font-size: 14px;
      line-height: 150%;
      color: #084ab9;
    }
  }
`;

export const NoProfile = styled.p`
  font-size: 14px;
  line-height: 150%;
  color: #000000;
`;

export const TitleNoProfile = styled(NoProfile)`
  font-weight: 700;
`;
