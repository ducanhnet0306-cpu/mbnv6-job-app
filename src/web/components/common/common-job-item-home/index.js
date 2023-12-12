import Link from 'next/link';
import {
  Content,
  CoverWrapper,
  DesktopWrapper,
  ExtraItem,
  FavoriteIconWrapper,
  JobCardHomeWrapper,
  JobHomeOverview,
  JobHomeTitle,
  JobItemExtra,
  Location,
  RecruiterName,
  Salary
} from './style';
import { FavoriteClassifiedIcon } from '../favorite-icon';

const CommonJobItemHome = ({ item, onTrackingGA, post_listing }) => {
  const RenderExtend = ({ item, className }) => (
    <JobItemExtra className={className}>
      <ExtraItem>
        <img src="/icons/clock.svg" width={16} height={16} />
        <span>{item.publish_display}</span>
      </ExtraItem>

      <Location>
        <img src="/icons/location.svg" width={16} height={16} />
        <span>{item.location}</span>
      </Location>

      <FavoriteIconWrapper>
        <FavoriteClassifiedIcon id={item.id} />
      </FavoriteIconWrapper>
    </JobItemExtra>
  );

  return (
    <>
      <JobCardHomeWrapper onClick={() => onTrackingGA(item, post_listing)}>
        <DesktopWrapper>
          <CoverWrapper>
            {item.job_company_name ? (
              <>
                <img
                  src="/images/bg-search-desktop.jpg"
                  width={32}
                  height={32}
                />

                <span>{item.job_company_name}</span>
              </>
            ) : (
              <span className="personal-jobseeker">Nhà tuyển dụng cá nhân</span>
            )}
          </CoverWrapper>
          <Content>
            <JobHomeOverview>
              <JobHomeTitle>
                <Link href={item.url}>{item.title}</Link>
              </JobHomeTitle>
              {/* <RecruiterName>
                {item.recruiter_verified && (
                  <img src="/icons/check-blue.svg" width={16} height={16} />
                )}
                <span>{item.recruiter_name}</span>
              </RecruiterName> */}
              <Salary>
                {item.price_display ? item.price_display : 'Thỏa thuận'}
              </Salary>
            </JobHomeOverview>
            <RenderExtend item={item} />
          </Content>
        </DesktopWrapper>
      </JobCardHomeWrapper>
    </>
  );
};

CommonJobItemHome.defaultProps = {
  onTrackingGA: () => void 0
};

export default CommonJobItemHome;
