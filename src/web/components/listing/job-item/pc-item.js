import { useState } from 'react';
import Link from 'next/link';
import { FavoriteClassifiedIcon } from '@/components/common';
import styled from 'styled-components';
import { isPostingUrgent } from '@/utils/common';
import Image from 'next/image';
import { device } from '@/styles/break-points';

const JobItemWrapper = styled.div`
  position: relative;
  border: solid 1px;
  border-color: ${props => (props.isUrgent ? '#23A95D' : '#DADCDF')};
  background-color: ${props => (props.isUrgent ? '#DFF4EA' : '#fff')};
  border-radius: 8px;
  padding: 16px;
  overflow: ${props => !props.showDetail && 'hidden'};
  display: flex;
  gap: 16px;
  flex-direction: column;

  &.active {
    border: solid 2px #23a95d;
  }

  &:hover:not(.active) {
    cursor: pointer;
    box-shadow: ${props =>
      props.isUrgent
        ? '0px 1px 8px 0px #00000014'
        : 'rgba(0, 0, 0, 0.3) 0px 1px 7px 0px'};
  }

  &.has-hover-effect:hover {
    .salary.display {
      display: none;
    }

    .quick-view {
      opacity: 1 !important;
    }

    .classified-title span {
      color: ${props => (props.isUrgent ? '#064F25' : 'var(--default)')};
    }
  }
`;

const JobItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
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

  > a {
    position: relative;
    z-index: 15;
  }
`;

const JobItemSalary = styled.div`
  margin-left: ${props => (props.isMarginLeft ? 'auto' : 'none')};

  span.salary {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: #bf1d28;

    &::after {
      position: absolute;
      z-index: 10;
      content: '';
      inset: -1px;
    }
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
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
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

const ActiveBorder = styled.div`
  left: 0;
  top: 4px;
  position: absolute;
  width: 4px;
  height: calc(100% - 8px);
  background-color: #23a95d;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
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

  > button {
    height: 36px;
    width: 132px;
    border-radius: 4px;
    border: solid 1px
      ${props => (props.isUrgent ? '#23A95D' : 'var(--default)')};
    padding: 8px 0;
    color: ${props => (props.isUrgent ? '#23A95D' : 'var(--default)')};
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #fff;

    span {
      font-size: 12px;
      font-weight: 700;
      line-height: 14px;
    }
  }
`;

const CompanyLogo = styled.div`
  position: relative;
  width: 88px;
  height: 88px;
  flex: none;

  > img {
    border: 1px solid ${props => (props.isUrgent ? '#8eeabe' : '#ECEDEF')};
    padding: 4px;
    border-radius: 4px;
  }

  ${device.down.md`
    width: 64px;
    height: 64px;
  `}
`;

const Title = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  > span {
    font-size: 14px;
    line-height: 21px;
    color: #64646d;

    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
  }
`;

export const JobItemPC = ({
  item,
  post_listing,
  onClick,
  isActive,
  showDetail
}) => {
  const [hasHoverEffect, setHasHoverEffect] = useState(true);

  const isUrgent = isPostingUrgent(item);

  const defaultLogo = '/images/post/default-logo-business.png';

  const getWrapperClasses = () => {
    const classNames = [];

    if (isActive) {
      classNames.push('active');
    }

    if (!isActive && hasHoverEffect) {
      classNames.push('has-hover-effect');
    }

    return classNames.join(' ');
  };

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
            <Image
              src="/icons/urgent-job-v2.svg"
              width={14}
              height={16}
              alt=""
            />
          </JobItemUrgentBadge>
        )}

        <JobCompany isUrgent={isUrgent}>
          <CompanyLogo isUrgent={isUrgent}>
            <Image
              src={item.company_image || defaultLogo}
              alt="Company avatar"
              layout="fill"
              className="logo"
            />
          </CompanyLogo>

          <TitleWrapper>
            <Title>
              {showDetail ? (
                <ShrinkTitle className="classified-title">
                  {item.title}
                </ShrinkTitle>
              ) : (
                <JobItemTitle
                  onMouseLeave={() => setHasHoverEffect(true)}
                  className="classified-title"
                >
                  <Link href={item.url} target="_blank">
                    {item.title}
                  </Link>
                </JobItemTitle>
              )}
              {item.company_name && <span>{item.company_name}</span>}
            </Title>

            {!showDetail && (
              <JobItemDescription>
                <JobItemSalary
                  onClick={() => onClick(item, post_listing)}
                  isMarginLeft={false}
                >
                  <span className="salary">{item.price_display}</span>
                </JobItemSalary>

                <JobItemExtra>
                  <ExtraItem>
                    <Image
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
                    <Image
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
                    <QuickViewWrapper
                      className="quick-view"
                      isUrgent={isUrgent}
                    >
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
            >
              <span className="salary">{item.price_display}</span>
            </JobItemSalary>

            <JobItemExtra>
              <ExtraItem>
                <Image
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
                <Image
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
                <QuickViewWrapper className="quick-view" isUrgent={isUrgent}>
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
              </>
            )}
          </JobItemDescription>
        )}
      </JobItemContent>
    </JobItemWrapper>
  );
};
