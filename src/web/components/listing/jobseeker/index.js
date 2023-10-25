import { getMissingFields, numberWithDots } from '@/utils/common';
import {
  BadgeWrapper,
  Content,
  GoodCandidate,
  MobileWrapper,
  NoProfile,
  Profile,
  ProfileInfo,
  ViewButton,
  ViewWrapper,
  WarningAddField
} from './style';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';

export const JobseekerBox = ({ jobseeker, authorized, self }) => {
  const router = useRouter();

  const avatar =
    jobseeker?.avatar || self?.avatar || Resources.images.defaultAvatar;

  const onEdit = () => {
    router.push(Resources.pages.jobseeker);
  };

  const renderHasJobseeker = () => (
    <>
      <h3 className="full-name">{jobseeker.full_name}</h3>
      <div className="badge">
        {jobseeker.is_satisfied ? (
          <BadgeWrapper>
            <GoodCandidate>
              <span className="icon" />
              <span className="name">Hồ sơ tốt</span>
            </GoodCandidate>
          </BadgeWrapper>
        ) : (
          <WarningAddField>
            <span className="icon" />
            <span className="name">{`Thêm ${getMissingFields(
              jobseeker.missing_fields
            )} mục để đạt hồ sơ tốt`}</span>
          </WarningAddField>
        )}
      </div>

      <ViewWrapper className="view">
        <span className="icon" />
        <span className="title">
          Lượt xem hồ sơ: {numberWithDots(jobseeker.view || 0)}
        </span>
      </ViewWrapper>
    </>
  );

  const renderNoJobseeker = () => (
    <>
      <h3 className="full-name">{self.full_name || self.phone}</h3>
      <NoProfile>Bạn chưa có hồ sơ - Tạo ngay để tìm việc nhanh nhất</NoProfile>
    </>
  );

  const renderUnauthorized = () => (
    <NoProfile>Bạn chưa có hồ sơ - Tạo ngay để tìm việc nhanh nhất</NoProfile>
  );

  const renderContent = () => {
    if (authorized) {
      if (jobseeker) {
        return renderHasJobseeker();
      } else {
        return renderNoJobseeker();
      }
    }

    return renderUnauthorized();
  };

  return (
    <MobileWrapper>
      <Content onClick={onEdit}>
        <Profile>
          <img className="avatar" alt="avatar" src={avatar} />

          <ProfileInfo>{renderContent()}</ProfileInfo>

          <ViewButton />
        </Profile>
      </Content>
    </MobileWrapper>
  );
};
