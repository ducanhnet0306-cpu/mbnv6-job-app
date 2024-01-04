import { useState } from 'react';
import Link from 'next/link';
import { FavoriteClassifiedIcon } from '@/components/common';
import styled from 'styled-components';

const JobItemWrapper = styled.div`
  position: relative;
  border: solid 1px;
  border-color: ${props => (props.isUrgent ? '#23A95D' : '#DADCDF')};
  background-color: ${props => (props.isUrgent ? '#DFF4EA' : '#fff')};
  border-radius: 4px;
  padding: 16px;
  height: ${props => (props.showDetail ? '184px' : '158px')};

  &.active {
    border: solid 1px var(--default);
  }

  &:hover:not(.active) {
    cursor: pointer;
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  &.has-hover-effect:hover {
    .quick-view {
      display: block;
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
  position: relative;
  top: 1px;
  left: -9px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 1px 0 1px 6px;
  font-size: 10px;
  font-weight: 700;
  line-height: 14px;
  color: #fff;
  width: 82px;
  background-image: url('/images/urgent-bg.png');
  background-repeat: no-repeat;
`;

const TitleWrapper = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const JobItemTitle = styled.div`
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;
  color: #000;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  > a {
    position: relative;
    z-index: 15;
  }

  a:hover {
    text-decoration: underline;
  }
`;

const JobItemSalary = styled.div`
  margin-left: ${props => (props.isMarginLeft ? 'auto' : 'none')};

  span.salary {
    font-size: 15px;
    font-weight: 400;
    line-height: 23px;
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
  gap: 24px;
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
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--gray70);
  height: 32px;

  img {
    border: solid 1px #ecedef;
    border-radius: 50%;
    object-fit: cover;
  }

  span {
    overflow: hidden;
    white-space: nowrap;
    max-width: 645px;
    text-overflow: ellipsis;
  }
`;

const ActiveBorder = styled.div`
  left: 0;
  top: 4px;
  position: absolute;
  width: 4px;
  height: calc(100% - 8px);
  background-color: var(--default);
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
  border-left: 10px solid var(--default);
  border-bottom: 5px solid transparent;
`;

export const JobItemPC = ({
  item,
  isUrgent,
  post_listing,
  onClick,
  isActive,
  showDetail
}) => {
  const [hasHoverEffect, setHasHoverEffect] = useState(true);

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
        {isActive && <ActiveBorder />}

        {isUrgent && (
          <JobItemUrgentBadge>
            <span>Tuyển gấp</span>
            <img src="/icons/urgent-job.svg" width={18} height={18} alt="" />
          </JobItemUrgentBadge>
        )}

        <JobCompany>
          {item.company_name ? (
            <>
              {item.company_image && (
                <img
                  src={item.company_image}
                  alt="Company avatar"
                  width={32}
                  height={32}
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
              <JobItemTitle>
                <span>{item.title}</span>
              </JobItemTitle>
            ) : (
              <JobItemTitle
                onMouseOver={() => setHasHoverEffect(false)}
                onMouseLeave={() => setHasHoverEffect(true)}
              >
                {showDetail ? (
                  <span>{item.title}</span>
                ) : (
                  <Link href={item.url} target="_blank">
                    <span>{item.title}</span>
                  </Link>
                )}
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
              <span
                className="salary"
                onClick={() => onClick(item, post_listing)}
              >
                {item.price_display}
              </span>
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
              <JobItemSalary isMarginLeft>
                <span
                  className="salary"
                  onClick={() => onClick(item, post_listing)}
                >
                  {item.price_display}
                </span>
              </JobItemSalary>
            )}
          </JobItemExtra>
        </JobItemDescription>

        {isActive && <ActiveRectangle />}
      </JobItemContent>
    </JobItemWrapper>
  );
};
