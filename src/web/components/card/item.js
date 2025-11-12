import { useState } from 'react';
import Link from 'next/link';
import {
  FavoriteClassifiedIcon,
  PartnerBadgeWrapper
} from '@/components/common';
import styled, { css } from 'styled-components';
import { isPostingUrgent } from '@/utils/common';
import { device } from '@/styles/break-points';

const JobItemWrapper = styled.div`
  position: relative;
  outline: solid 1px ${props => (props.isUrgent ? '#23A95D' : '#DADCDF')};
  background-color: ${props => (props.isUrgent ? '#DFF4EA' : '#fff')};
  border-radius: 8px;
  padding: 12px;
  overflow: ${props => !props.showDetail && 'hidden'};

  &.active {
    outline: solid 2px #23a95d;
  }

  &:hover:not(.active) {
    cursor: pointer;
    box-shadow: 0px 6px 6px 0px #00537d1a;
  }

  &.has-hover-effect:hover {
    .salary.display {
      display: none;
    }

    .quick-view {
      opacity: 1 !important;
    }

    .classified-title {
      color: ${props => (props.isUrgent ? '#079449' : 'var(--default)')};
    }
  }
`;

const JobItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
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
  bottom: 18px;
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

const TitleWrapper = styled.div`
  display: flex;
  gap: 16px;
  flex-direction: column;
  width: calc(100% - 96px);

  ${device.down.md`
    width: calc(100% - 72px);
  `}
`;

const ShrinkTitle = styled.div`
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
`;

const JobItemTitle = styled.h2`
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

const JobItemSalary = styled.div`
  margin-left: ${props => (props.isMarginLeft ? 'auto' : 'none')};

  span.salary {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: #bf1d28;

    ${props =>
      props.isShowDetail &&
      css`
        &::after {
          position: absolute;
          z-index: 15;
          content: '';
          inset: -1px;
        }
      `}
  }
`;

const JobItemExtra = styled.div`
  display: flex;
  gap: 12px;
  flex-direction: column;
  position: relative;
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
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000000;

    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
  }
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 20;
  margin-left: auto;
`;

const JobCompany = styled.div`
  display: flex;
  gap: 8px;
  font-family: system-ui;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: #212325;
`;

const ActiveRectangle = styled.div`
  position: absolute;
  right: -10px;
  top: calc(50% - 10px);
  width: 0;
  height: 0;
  border-top: 10px solid transparent;
  border-left: 10px solid #23a95d;
  border-bottom: 10px solid transparent;
`;

const QuickViewWrapper = styled.div`
  margin-left: auto;
  opacity: 0;
  transition: opacity 0.2s ease-in;
  position: absolute;
  right: 12px;
  bottom: 48px;

  &:hover {
    span {
      text-decoration: underline;
      text-decoration-thickness: 2px;
    }
  }

  > button {
    width: 145px;
    height: 40px;
    border-radius: 8px;
    border: solid 1px
      ${props => (props.isUrgent ? '#23A95D' : 'var(--default)')};
    padding: 8px 0px;
    color: ${props => (props.isUrgent ? '#23A95D' : 'var(--default)')};
    display: flex;
    gap: 8px;
    justify-content: center;
    align-items: center;
    background-color: #fff;

    span {
      font-size: 15px;
      font-weight: 600;
      line-height: 150%;
    }
  }

  &::after {
    position: absolute;
    z-index: 20;
    content: '';
    inset: -1px;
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
    width: 24px;
    height: 24px;
  }

  > span {
    font-size: 12px;
    line-height: 150%;
    color: #ffffff;
  }
`;

const Title = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  > span,
  .company-name {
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
    &.level3 {
      width: unset;
    }
  }
`;

export const CardItem = ({
  item,
  post_listing,
  onClick,
  isActive,
  showDetail,
  hidePartnerBadge,
  isListing = true
}) => {
  const [hasHoverEffect, setHasHoverEffect] = useState(true);

  const isUrgent = isListing && isPostingUrgent(item);

  const defaultLogo = '/images/post/default-logo-business.png';

  const getWrapperClasses = () => {
    const classNames = [];

    if (isActive) {
      classNames.push('active');
    }

    if (!isActive && hasHoverEffect) {
      classNames.push('has-hover-effect');
    }

    if (!isListing) {
      classNames.push('item-handle');
    }
    return classNames.join(' ');
  };
  const orgType = item?.is_partner
    ? 'partner'
    : item?.org_level == 3
    ? 'level3'
    : '';

  return (
    <JobItemWrapper
      id={item.id}
      className={getWrapperClasses()}
      isUrgent={isUrgent}
      showDetail={showDetail}
    >
      <JobItemContent>
        {isActive && <ActiveRectangle isUrgent={isUrgent} />}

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
              {showDetail ? (
                <ShrinkTitle className="classified-title">
                  {item.title}
                </ShrinkTitle>
              ) : (
                <JobItemTitle className={`${isListing ? '' : ' handle'}`}>
                  <Link
                    href={item.url}
                    target="_blank"
                    onMouseLeave={() => setHasHoverEffect(true)}
                    className="classified-title"
                  >
                    {item.title}
                  </Link>
                </JobItemTitle>
              )}

              <PartnerBadgeWrapper
                hidePartnerBadge={hidePartnerBadge}
                isVerifiedPartner={item?.is_partner}
                orgType={orgType}
              >
                {item.company_name && (
                  <span className={`company-name ${orgType}`}>
                    {item.company_name?.toUpperCase()}
                  </span>
                )}
              </PartnerBadgeWrapper>
            </Title>

            {!showDetail && (
              <JobItemDescription>
                <JobItemSalary isMarginLeft={false}>
                  <span className="salary">{item.price_display}</span>
                </JobItemSalary>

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
                </JobItemExtra>
                {!showDetail && (
                  <>
                    {isListing && (
                      <QuickViewWrapper
                        onClick={() => onClick(item, post_listing)}
                        className="quick-view"
                        isUrgent={isUrgent}
                      >
                        <button>
                          <span>Xem nhanh</span>
                          {isUrgent ? (
                            <img
                              alt="quick view"
                              src="/icons/quick-view-urgent.svg"
                              width={24}
                              height={24}
                            />
                          ) : (
                            <img
                              alt="quick view"
                              src="/icons/quick-view.svg"
                              width={24}
                              height={24}
                            />
                          )}
                        </button>
                      </QuickViewWrapper>
                    )}
                  </>
                )}
              </JobItemDescription>
            )}

            {/* <FavoriteIconWrapper
              onMouseOver={() => setHasHoverEffect(false)}
              onMouseLeave={() => setHasHoverEffect(true)}
            >
              <FavoriteClassifiedIcon id={item.id} />
            </FavoriteIconWrapper> */}
          </TitleWrapper>
        </JobCompany>

        {showDetail && (
          <JobItemDescription>
            <JobItemSalary
              onClick={() => onClick(item, post_listing)}
              isMarginLeft={false}
              isShowDetail={true}
            >
              <span className="salary">{item.price_display}</span>
            </JobItemSalary>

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
            </JobItemExtra>
            {!showDetail && (
              <>
                {isListing && (
                  <QuickViewWrapper className="quick-view">
                    <button>
                      <span>Xem nhanh</span>
                      {isUrgent ? (
                        <img
                          alt="quick view"
                          src="/icons/quick-view-urgent.svg"
                          width={20}
                          height={20}
                        />
                      ) : (
                        <img
                          alt="quick view"
                          src="/icons/quick-view.svg"
                          width={20}
                          height={20}
                        />
                      )}
                    </button>
                  </QuickViewWrapper>
                )}
              </>
            )}
          </JobItemDescription>
        )}
      </JobItemContent>
    </JobItemWrapper>
  );
};
