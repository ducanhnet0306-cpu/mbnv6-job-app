import { GoodCandidate } from './style';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import {
  Avatar,
  CreateJobseekerLink,
  Info,
  JobseekerArrowButton,
  JobseekerContent,
  JobseekerUserInfo,
  JobseekerWrapper,
  RenderInfo
} from '@/components/common/personal-menu/style';
import { WarningAddField } from '@/components/listing/jobseeker/style';
import { getMissingFields } from '@/utils/common';

export const JobseekerProfile = ({
  jobseeker,
  onView,
  citiesConfig,
  jobConfig,
  self
}) => {
  const router = useRouter();
  const getJobNames = (job_types = []) =>
    job_types.map(id => getJobName(id)).join(', ');

  const getJobName = id => jobConfig?.job_types?.find(i => i.id === id)?.name;

  const avatar = self?.image_url || Resources.images.defaultAvatar;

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

  const onClickCard = e => {
    if (!jobseeker) {
      router.push(Resources.pages.createJobseeker);
    } else {
      onView();
    }
  };

  return (
    <JobseekerWrapper>
      <JobseekerUserInfo>
        <Avatar src={avatar} alt="avatar" />
        <span className="full-name">{self?.full_name}</span>
      </JobseekerUserInfo>

      <JobseekerContent onClick={onClickCard}>
        <Info>
          {jobseeker ? (
            <>
              <span className="full-name">Hồ sơ của tôi</span>
              {jobseeker.is_satisfied ? (
                <GoodCandidate>
                  <span className="icon" />
                  <span className="name">Hồ sơ tốt</span>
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
              Bạn chưa có hồ sơ - Tạo ngay để tìm việc nhanh nhất
            </CreateJobseekerLink>
          )}
        </Info>

        <JobseekerArrowButton />
      </JobseekerContent>
    </JobseekerWrapper>
  );
};
