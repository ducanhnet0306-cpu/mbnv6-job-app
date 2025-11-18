import {
  FavoriteClassifiedIcon,
  PartnerBadgeWrapper
} from '@/components/common';
import { device, size } from '@/styles/break-points';
import { isPostingUrgent } from '@/utils/common';
import Link from 'next/link';
import styled from 'styled-components';

const JobItemWrapper = styled.div`
  @media (max-width: ${size.lg - 0.2}px) {
    position: relative;
    border: solid 1px;
    border-color: ${props => (props.isUrgent ? '#23A95D' : '#ECEDEF')};
    background-color: ${props => (props.isUrgent ? '#DFF4EA' : '#fff')};
    border-radius: 8px;
    padding: 12px;
    padding-bottom: 16px;
  }

  @media (min-width: ${size.lg}px) {
    position: relative;
    border: solid 1px;
    border-color: ${props => (props.isUrgent ? '#23A95D' : '#DADCDF')};
    background-color: ${props => (props.isUrgent ? '#DFF4EA' : '#fff')};
    border-radius: 8px;
    padding: 16px;
    display: flex;
    gap: 16px;
    flex-direction: column;
    overflow: hidden;
  }
`;

const JobItemContent = styled.div`
  ${device.down.lg`
    display: flex;
    flex-direction: column;
    gap: 8px;
  `}

  ${device.up.lg`
    display: flex;
    flex-direction: column;
    gap: 16px;
  `}
`;

const JobItemDescription = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 12px;
`;

const JobItemUrgentBadge = styled.div`
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: flex;
  gap: 2px;
  align-items: center;
  background-color: #078959;
  border-radius: 8px;
  padding: 2px 8px;

  > span {
    font-size: 12px;
    font-weight: 700;
    line-height: 20px;
    color: #ffffff;
  }
`;

const JobItemTitle = styled.h2`
  ${device.down.lg`
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000;

    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
    overflow-wrap: break-word;

    &::after {
      position: absolute;
      z-index: 10;
      content: '';
      inset: -1px;
    }
  `}

  ${device.up.lg`
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #000;

    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
    overflow-wrap: break-word;
  `}
`;

const JobItemSalary = styled.div`
  ${device.down.lg`
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #bf1d28;
  `}

  ${device.up.lg`
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: #bf1d28;
  `}
`;

const MoreInfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: relative;
`;

const JobItemExtra = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ExtraItem = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;

  .label {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #b1b3b5;
  }

  .title {
    font-weight: 400;
    color: #000000;

    ${device.down.lg`
      font-size: 12px;
      line-height: 18px;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
    `}

    ${device.up.lg`
      font-size: 14px;
      line-height: 21px;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
    `}
  }
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 20;
  margin-left: auto;
`;

const JobCompany = styled.div`
  @media (max-width: ${size.lg - 0.2}px) {
    display: flex;
    gap: 8px;
    font-family: system-ui;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    color: #212325;
  }

  @media (min-width: ${size.lg}px) {
    display: flex;
    gap: 8px;
    font-family: system-ui;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    color: #212325;

    &::after {
      position: absolute;
      z-index: 10;
      content: '';
      inset: -1px;
    }
  }
`;

const LogoWrapper = styled.div`
  position: relative;
  width: 88px;
  height: 88px;

  ${device.down.md`
    width: 64px;
    height: 64px;
  `}
`;

const CompanyLogo = styled.img`
  width: 88px;
  height: 88px;
  flex: none;

  border: 1px solid ${props => (props.isUrgent ? '#8eeabe' : '#ECEDEF')};
  padding: 4px;
  border-radius: 4px;

  ${device.down.md`
    width: 64px;
    height: 64px;
  `}
`;

const ClassifiedExpired = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #00000080;
  border-radius: 8px;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  > img {
    width: 16px;
    height: 16px;
  }

  > span {
    font-size: 10px;
    line-height: 150%;
    color: #ffffff;
  }
`;

const TitleWrapper = styled.div`
  display: flex;
  gap: 4px;
  flex-direction: column;
  width: calc(100% - 72px);
`;

const Title = styled.div`
  ${device.up.lg`
    display: flex;
    flex-direction: column;
    gap: 12px;

    > span, .company-name {
      font-size: 14px;
      line-height: 21px;
      color: #64646d;

      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
      overflow-wrap: break-word;
      &.level3{
       width: unset;
      }
    }
  `}

  ${device.down.lg`
    display: flex;
    flex-direction: column;
    gap: 4px;

    > span, .company-name {
      font-size: 14px;
      line-height: 21px;
      color: #64646d;

      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
      overflow-wrap: break-word;
      &.level3{
       width: unset;
      }
    }
     .icon-verify{
        margin-left: 4px;
    }
  `}
`;

const JobTitle = styled.h2`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: #000;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  overflow-wrap: break-word;

  a::after {
    position: absolute;
    z-index: 15;
    content: '';
    inset: -1px;
  }
`;

/** Vì render theo `isMobile` (client-side) nên SSR luôn render Component này.
 * Do đó cần khởi tạo css cho phiên bản desktop (sử dụng media min-width lg) tránh layout-shift trên desktop.
 */
export const CardItemMobile = ({
  item,
  post_listing,
  onClick,
  hidePartnerBadge,
  isListing = true,
  className = ''
}) => {
  const isUrgent = isListing && isPostingUrgent(item);
  const defaultLogo = '/images/post/default-logo-business.png';
  const orgType = item?.is_partner
    ? 'partner'
    : item?.org_level == 3
    ? 'level3'
    : '';
  return (
    <JobItemWrapper id={item.id} isUrgent={isUrgent} className={className}>
      <JobItemContent>
        {isUrgent && (
          <JobItemUrgentBadge>
            <span>Tuyển gấp</span>
            <img src="/icons/urgent-job-v2.svg" width={14} height={16} alt="" />
          </JobItemUrgentBadge>
        )}

        <JobCompany isUrgent={isUrgent}>
          <LogoWrapper>
            <CompanyLogo
              isUrgent={isUrgent}
              src={item.company_image || defaultLogo}
              alt="Company avatar"
              className="logo"
            />

            {item.is_expired && (
              <ClassifiedExpired>
                <img src="/icons/32/clock.svg" alt="" />
                <span>Tin hết hạn</span>
              </ClassifiedExpired>
            )}
          </LogoWrapper>

          <TitleWrapper>
            <Title>
              {isListing ? (
                <JobItemTitle onClick={() => onClick(item, post_listing)}>
                  <span>{item.title}</span>
                </JobItemTitle>
              ) : (
                <JobTitle className={`${isListing ? '' : ' handle-mobile'}`}>
                  <Link href={item.url} target="_blank">
                    {item.title}
                  </Link>
                </JobTitle>
              )}

              <PartnerBadgeWrapper
                hidePartnerBadge={hidePartnerBadge}
                isVerifiedPartner={item?.is_partner}
                orgType={orgType}
              >
                <span className={`company-name ${orgType}`}>
                  {item.company_name?.toUpperCase()}
                </span>
              </PartnerBadgeWrapper>
            </Title>

            <JobItemDescription className="pc-only">
              <MoreInfoWrapper>
                <JobItemSalary>{item.price_display}</JobItemSalary>

                <JobItemExtra>
                  <ExtraItem>
                    <img
                      src="/icons/16/location-black.svg"
                      width={16}
                      height={16}
                      alt=""
                    />
                    <div>
                      <div className="title">{item.location}</div>
                    </div>
                  </ExtraItem>
                  <ExtraItem>
                    <img
                      src="/icons/16/clock-black.svg"
                      width={16}
                      height={16}
                      alt=""
                    />
                    <div>
                      <div className="title">{item.publish_display}</div>
                    </div>
                  </ExtraItem>

                  {/* <FavoriteIconWrapper>
                <FavoriteClassifiedIcon id={item.id} />
              </FavoriteIconWrapper> */}
                </JobItemExtra>
              </MoreInfoWrapper>
            </JobItemDescription>
          </TitleWrapper>
        </JobCompany>

        <JobItemDescription className="mobile-only">
          <MoreInfoWrapper>
            <JobItemSalary>{item.price_display}</JobItemSalary>

            <JobItemExtra>
              <ExtraItem>
                <img
                  src="/icons/16/location-black.svg"
                  width={16}
                  height={16}
                  alt=""
                />
                <div>
                  <div className="title">{item.location}</div>
                </div>
              </ExtraItem>
              <ExtraItem>
                <img
                  src="/icons/16/clock-black.svg"
                  width={16}
                  height={16}
                  alt=""
                />
                <div>
                  <div className="title">{item.publish_display}</div>
                </div>
              </ExtraItem>

              {/* <FavoriteIconWrapper>
                <FavoriteClassifiedIcon id={item.id} />
              </FavoriteIconWrapper> */}
            </JobItemExtra>
          </MoreInfoWrapper>
        </JobItemDescription>
      </JobItemContent>
    </JobItemWrapper>
  );
};
