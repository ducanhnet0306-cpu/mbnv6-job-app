import React, { useEffect } from 'react';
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
  LabelPartner,
  Location,
  Salary,
  TitleUrgent
} from './style';
import { isPostingUrgent } from '@/utils/common';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';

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

  const isPartner = item?.is_partner;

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
                <Link href={item.url}>{item.title}</Link>
              </JobTitle>
              <CompanyInfo isPartner={isPartner}>
                {isPartner && <LabelPartnerContent isCheckSmall={true} />}
                <span className="company-name">{item.company_name}</span>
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

export const LabelPartnerContent = ({ isCheckSmall = false }) => {
  return (
    <LabelPartner className={`label-des ${isCheckSmall ? 'small' : ''}`}>
      Đối tác
    </LabelPartner>
  );
};
