import { useEffect } from 'react';
import {
  CardInfo,
  CardInfoWrapper,
  CompanyInfo,
  Content,
  CoverWrapper,
  DesktopWrapper,
  ExtraItem,
  JobCardWrapper,
  JobItemExtra,
  JobOverview,
  JobTitle,
  JobTitleWrapper,
  Location,
  Salary,
  TitleUrgent
} from './style';
import { isPostingUrgent } from '@/utils/common';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import { BusinessPartnerBadge } from '../common';

const OrganizationJobItem = ({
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

  const orgType = item?.is_partner
    ? 'partner'
    : item?.org_level == 3
    ? 'level3'
    : '';

  const RenderExtend = ({ item }) => (
    <JobItemExtra>
      <Location>
        <img
          src="/icons/16/location-black.svg"
          width={16}
          height={16}
          alt="location"
        />
        <span>{item.location}</span>
      </Location>

      <ExtraItem>
        <img
          src="/icons/16/clock-black.svg"
          width={16}
          height={16}
          alt="clock"
        />
        <span>{item.publish_display}</span>
      </ExtraItem>

      {/* <FavoriteIconWrapper>
        <FavoriteClassifiedIcon id={item.id} />
      </FavoriteIconWrapper> */}
    </JobItemExtra>
  );
  return (
    <JobCardWrapper
      className="job-item"
      onClick={() => onTrackingGA(item, post_listing)}
      isUrgent={isUrgent}
      ref={ref}
    >
      <DesktopWrapper>
        {isUrgent && (
          <TitleUrgent>
            <span>Tuyển gấp</span>

            <img src="/icons/urgent-job-v2.svg" width={14} height={16} alt="" />
          </TitleUrgent>
        )}
        <CardInfoWrapper>
          <CoverWrapper isUrgent={isUrgent}>
            <img src={item.company_image || defaultLogo} alt="" />
          </CoverWrapper>

          <CardInfo>
            <JobTitleWrapper>
              <JobTitle isUrgent={isUrgent}>
                <Link href={item.url}>
                  <h3 className="title">{item.title}</h3>
                </Link>
              </JobTitle>

              <CompanyInfo isPartner={item?.is_partner}>
                {item?.is_partner && <BusinessPartnerBadge />}
                <span className={`company-name ${orgType}`}>
                  {item.company_name?.toUpperCase()}
                </span>
                {orgType == 'level3' && <span className="icon-verify" />}
              </CompanyInfo>
            </JobTitleWrapper>
            <Content className="pc-only">
              <JobOverview>
                <Salary isUrgent={isUrgent}>
                  {item.price_display ? item.price_display : 'Thỏa thuận'}
                </Salary>
              </JobOverview>
              <RenderExtend item={item} />
            </Content>
          </CardInfo>
        </CardInfoWrapper>

        <Content className="mobile-only">
          <JobOverview>
            <Salary isUrgent={isUrgent}>
              {item.price_display ? item.price_display : 'Thỏa thuận'}
            </Salary>
          </JobOverview>
          <RenderExtend item={item} />
        </Content>
      </DesktopWrapper>
    </JobCardWrapper>
  );
};

export default OrganizationJobItem;
