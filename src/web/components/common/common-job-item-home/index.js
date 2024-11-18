import Link from 'next/link';
import {
  Content,
  CoverWrapper,
  ExtraItem,
  ExtraWrapper,
  FavoriteIconWrapper,
  JobCardHomeWrapper,
  JobCardInfo,
  JobCardInfoWrapper,
  JobHomeCompanyName,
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
import Image from 'next/image';

const CommonJobItemHome = ({
  item,
  onTrackingGA,
  post_listing,
  trackingIds
}) => {
  const isUrgent = isPostingUrgent(item);
  const defaultLogo = '/images/post/default-logo-business.png';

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

  const RenderExtend = ({ item, className, isUrgent }) => (
    <JobItemExtra className={className}>
      <Location>
        <Image
          src="/icons/16/location-black.svg"
          width={16}
          height={16}
          alt="location"
        />
        <span>{item.location}</span>
      </Location>

      <ExtraWrapper>
        <ExtraItem>
          <Image
            src="/icons/16/clock-black.svg"
            width={16}
            height={16}
            alt="clock"
          />
          <span>{item.publish_display}</span>
        </ExtraItem>

        {isUrgent && (
          <TitleUrgent>
            <span>Tuyển gấp</span>

            <Image
              src="/icons/urgent-job-v2.svg"
              width={14}
              height={16}
              alt=""
            />
          </TitleUrgent>
        )}
      </ExtraWrapper>

      {/* <FavoriteIconWrapper>
        <FavoriteClassifiedIcon id={item.id} />
      </FavoriteIconWrapper> */}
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
      <JobCardInfoWrapper>
        <CoverWrapper isUrgent={isUrgent}>
          <Image src={item.company_image || defaultLogo} layout="fill" alt="" />
        </CoverWrapper>

        <JobCardInfo>
          <JobHomeTitle isUrgent={isUrgent}>
            <Link href={item.url}>{item.title}</Link>
          </JobHomeTitle>

          {item.company_name && (
            <JobHomeCompanyName>{item.company_name}</JobHomeCompanyName>
          )}
        </JobCardInfo>
      </JobCardInfoWrapper>

      <Content>
        <Salary>
          {item.price_display ? item.price_display : 'Thỏa thuận'}
        </Salary>
        <RenderExtend item={item} isUrgent={isUrgent} />
      </Content>
    </JobCardHomeWrapper>
  );
};

CommonJobItemHome.defaultProps = {
  onTrackingGA: () => void 0
};

export default CommonJobItemHome;
