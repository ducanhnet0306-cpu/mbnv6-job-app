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
  Salary,
  TitleUrgent
} from './style';
import { FavoriteClassifiedIcon } from '../favorite-icon';
import { isPostingUrgent } from '@/utils/common';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';

const CommonJobItemHome = ({
  item,
  onTrackingGA,
  post_listing,
  trackingIds
}) => {
  const isUrgent = isPostingUrgent(item);

  const { ref, inView } = useInView({
    threshold: 0,
    fallbackInView: true
  });

  useEffect(() => {
    if (inView && !item.tracked) {
      item.tracked = true;
      trackingIds?.push(item.id);
    }
  }, [inView]);

  const RenderExtend = ({ item, className }) => (
    <JobItemExtra className={className}>
      <Location>
        <img src="/icons/location.svg" width={16} height={16} alt="location" />
        <span>{item.location}</span>
      </Location>

      <ExtraItem>
        <img src="/icons/clock.svg" width={16} height={16} alt="clock" />
        <span>{item.publish_display}</span>
      </ExtraItem>

      <FavoriteIconWrapper>
        <FavoriteClassifiedIcon id={item.id} />
      </FavoriteIconWrapper>
    </JobItemExtra>
  );

  const className = `job-item ${item.pcOnly ? 'up-lg-only' : ''}`;

  return (
    <JobCardHomeWrapper
      className={className}
      onClick={() => onTrackingGA(item, post_listing)}
      isUrgent={isUrgent}
      ref={ref}
    >
      <DesktopWrapper>
        {isUrgent && (
          <TitleUrgent>
            <img src="/icons/urgent.svg" alt="" />
          </TitleUrgent>
        )}
        <CoverWrapper isUrgent={isUrgent}>
          {item.company_name ? (
            <>
              {item.company_image && (
                <img src={item.company_image} width={32} height={32} alt="" />
              )}

              <span>{item.company_name}</span>
            </>
          ) : (
            <span className="personal-jobseeker">Nhà tuyển dụng cá nhân</span>
          )}
        </CoverWrapper>
        <Content>
          <JobHomeOverview>
            <JobHomeTitle isUrgent={isUrgent}>
              <Link href={item.url}>{item.title}</Link>
            </JobHomeTitle>
            {/* <RecruiterName>
                {item.recruiter_verified && (
                  <img src="/icons/check-blue.svg" width={16} height={16} alt="" />
                )}
                <span>{item.recruiter_name}</span>
              </RecruiterName> */}
            <Salary isUrgent={isUrgent}>
              {item.price_display ? item.price_display : 'Thỏa thuận'}
            </Salary>
          </JobHomeOverview>
          <RenderExtend item={item} />
        </Content>
      </DesktopWrapper>
    </JobCardHomeWrapper>
  );
};

CommonJobItemHome.defaultProps = {
  onTrackingGA: () => void 0
};

export default CommonJobItemHome;
