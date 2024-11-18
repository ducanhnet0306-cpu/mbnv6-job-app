import { useState } from 'react';
import Link from 'next/link';
import { FavoriteClassifiedIcon } from '@/components/common';
import styled from 'styled-components';
import { isPostingUrgent } from '@/utils/common';

const JobItemWrapper = styled.div`
  position: relative;
  border: solid 1px;
  border-color: ${props => (props.isUrgent ? '#23A95D' : '#DADCDF')};
  background-color: ${props => (props.isUrgent ? '#DFF4EA' : '#fff')};
  border-radius: 4px;
  padding: 16px;
  height: ${props => (props.showDetail ? '181px' : '146px')};
  overflow: ${props => !props.showDetail && 'hidden'};
  transition: all 0.25s ease-in-out;

  &.active {
    border: solid 1px
      ${props => (props.isUrgent ? '#23A95D' : 'var(--default)')};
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
      transform: translateX(0) !important;
    }

    .classified-title span {
      color: ${props => (props.isUrgent ? '#064F25' : 'var(--default)')};
    }
  }
`;

const JobItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const JobItemDescription = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 12px;
`;

const JobItemUrgentBadge = styled.div`
  position: absolute;
  top: 0px;
  right: -2px;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 1px 0 1px 6px;
  font-size: 10px;
  font-weight: 700;
  line-height: 14px;
  color: #fff;
  width: 82px;
  background-image: url('/images/urgent-bg-2.png');
  background-repeat: no-repeat;
`;

const TitleWrapper = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const ShrinkTitle = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: #000;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const JobItemTitle = styled.h2`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: #000;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  > a {
    position: relative;
    z-index: 15;
  }
`;

const JobItemSalary = styled.div`
  margin-left: ${props => (props.isMarginLeft ? 'auto' : 'none')};

  span.salary {
    font-size: 15px;
    font-weight: 400;
    line-height: 23px;
    color: #bf1d28;
  }
`;

const JobItemExtra = styled.div`
  display: flex;
  gap: 24px;
  position: relative;
`;

const ExtraItem = styled.div`
  display: flex;
  gap: 2px;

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
    color: #64646d;

    max-width: 250px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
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
  align-items: center;
  font-family: system-ui;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: #212325;
  height: 32px;

  img {
    border: solid 1px #ecedef;
    border-radius: ${props => (props.isUrgent ? '50%' : '4px')};
    object-fit: cover;
  }

  span {
    overflow: hidden;
    white-space: nowrap;
    max-width: 645px;
    text-overflow: ellipsis;
  }

  &::after {
    position: absolute;
    z-index: 10;
    content: '';
    inset: -1px;
  }
`;

const ActiveBorder = styled.div`
  left: 0;
  top: 4px;
  position: absolute;
  width: 4px;
  height: calc(100% - 8px);
  background-color: ${props => (props.isUrgent ? '#23A95D' : 'var(--default)')};
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
`;

const ActiveRectangle = styled.div`
  position: absolute;
  right: -10px;
  top: calc(50% - 5px);
  width: 0;
  height: 0;
  border-top: 5px solid transparent;
  border-left: 10px solid
    ${props => (props.isUrgent ? '#23A95D' : 'var(--default)')};
  border-bottom: 5px solid transparent;
`;

const QuickViewWrapper = styled.div`
  margin-left: auto;
  transform: translateX(150%);
  transition: transform 0.5s;
  position: absolute;
  right: 0;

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

export const JobItemPC = ({
  item,
  post_listing,
  onClick,
  isActive,
  showDetail
}) => {
  const [hasHoverEffect, setHasHoverEffect] = useState(true);

  const isUrgent = isPostingUrgent(item);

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
        {isActive && <ActiveBorder isUrgent={isUrgent} />}
        {isActive && <ActiveRectangle isUrgent={isUrgent} />}

        {isUrgent && (
          <JobItemUrgentBadge>
            <img src="/icons/urgent-job.svg" width={18} height={18} alt="" />
            <span>Tuyển gấp</span>
          </JobItemUrgentBadge>
        )}

        <JobCompany
          isUrgent={isUrgent}
          onClick={() => onClick(item, post_listing)}
        >
          {item.company_name ? (
            <>
              {item.company_image && (
                <img
                  src={item.company_image}
                  alt="Company avatar"
                  width={34}
                  height={34}
                />
              )}
              <span>{item.company_name}</span>
            </>
          ) : (
            <span>Nhà tuyển dụng cá nhân</span>
          )}
        </JobCompany>

        <JobItemDescription>
          <TitleWrapper>
            {showDetail ? (
              <ShrinkTitle className="classified-title">
                <span>{item.title}</span>
              </ShrinkTitle>
            ) : (
              <JobItemTitle
                onMouseOver={() => setHasHoverEffect(false)}
                onMouseLeave={() => setHasHoverEffect(true)}
                className="classified-title"
              >
                <Link href={item.url} target="_blank">
                  <span>{item.title}</span>
                </Link>
              </JobItemTitle>
            )}

            <FavoriteIconWrapper
              onMouseOver={() => setHasHoverEffect(false)}
              onMouseLeave={() => setHasHoverEffect(true)}
            >
              <FavoriteClassifiedIcon id={item.id} />
            </FavoriteIconWrapper>
          </TitleWrapper>

          {showDetail && (
            <JobItemSalary isMarginLeft={false}>
              <span className="salary">{item.price_display}</span>
            </JobItemSalary>
          )}

          <JobItemExtra>
            <ExtraItem>
              <img
                src="/icons/location-gray.svg"
                width={16}
                height={16}
                alt=""
              />
              <div>
                <div className="label">Địa điểm làm việc</div>
                <div className="title">{item.location}</div>
              </div>
            </ExtraItem>
            <ExtraItem>
              <img src="/icons/clock-gray.svg" width={16} height={16} alt="" />
              <div>
                <div className="label">Ngày đăng tin</div>
                <div className="title">{item.publish_display}</div>
              </div>
            </ExtraItem>

            {!showDetail && (
              <>
                <JobItemSalary isMarginLeft>
                  <span className="salary display">{item.price_display}</span>
                </JobItemSalary>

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
          </JobItemExtra>
        </JobItemDescription>
      </JobItemContent>
    </JobItemWrapper>
  );
};
