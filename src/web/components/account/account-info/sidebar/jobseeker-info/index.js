import { GoodCandidate } from './style';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import {
  Avatar,
  CreateJobseekerLink,
  Info,
  JobseekerArrowButton,
  JobseekerContent,
  JobseekerHeader,
  JobseekerWrapper,
  RenderInfo
} from '@/components/common/personal-menu/style';

export const JobseekerProfile = ({
  jobseeker = {},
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
    const notTriggerViewTypes = ['checkbox', 'button'];
    if (Object.keys(jobseeker).length === 0) {
      router.push(Resources.pages.createJobseeker);
    } else if (notTriggerViewTypes.includes(e.target.type) === false) {
      onView();
    }
  };

  return (
    <JobseekerWrapper>
      <JobseekerHeader>
        <Avatar src={avatar} alt="avatar" />
        <span className="full-name">{self.full_name}</span>
      </JobseekerHeader>

      <JobseekerContent onClick={onClickCard}>
        <Info>
          {Object.entries(jobseeker).length > 0 ? (
            <>
              <span className="full-name">Hồ sơ của tôi</span>
              {jobseeker.is_satisfied && (
                <GoodCandidate>
                  <span className="icon" />
                  <span className="name">Hồ sơ tốt</span>
                </GoodCandidate>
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
