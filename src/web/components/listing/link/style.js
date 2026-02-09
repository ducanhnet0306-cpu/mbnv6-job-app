import { Resources } from '@/resources';
import { device, size } from '@/styles/break-points';
import Link from 'next/link';
import { Fragment } from 'react';
import styled from 'styled-components';
import { getUrlWithQuery } from '../listing-base';

export const ListingLinkWrapper = styled.div`
  border-radius: 8px 8px 2px 2px;
  background-color: #fff;

  .slick-slider {
    padding: 16px 0 40px;

    .slick-list {
      padding: 8px 24px;
    }

    .slick-track {
      display: flex;

      &::before,
      &::after {
        display: none;
      }
    }

    button.slick-arrow {
      width: 32px;
      height: 32px;

      &.slick-next {
        right: -15px;
      }

      &.slick-prev {
        left: -15px;
      }
    }

    .slick-dots {
      li:not(.slick-active) > button::before {
        color: #ecedef;
      }

      bottom: 16px;
    }
  }

  @media (max-width: ${size.lg}px) {
    height: 100%;

    .slick-slider {
      padding: 0;
      padding-bottom: 36px;

      .slick-list {
        padding: 0 8px;
      }

      .slick-slide {
        > div {
          min-height: 112px;
          display: flex;
          //** TODO: Chỉnh gap theo width của tổng item để full content khi ở mobile */
          gap: calc((100% - (4 * 80px) - 16px) / 3);

          &:nth-child(2) {
            margin-top: 8px;
          }
        }
      }

      .slick-dots {
        bottom: 12px;
      }
    }
  }
`;

const ListingLinkItemWrapper = styled(Link)`
  display: inline-flex;
  flex-direction: column;
  gap: 8px;
  width: 132px;
  align-items: center;
  font-size: 15px;
  line-height: 24px;
  color: #212325;
  text-align: center;
  margin-right: 8px;

  &:hover {
    span.title {
      color: var(--default);
    }
  }

  ${device.down.lg`
    padding: 0 0;
    width: 80px;
    margin: 0;
    justify-self: center;

  `}

  &.pc {
    ${device.down.lg`
     display: none;
  `}
  }
`;

const ListingViewAllItemWrapper = styled.div`
  display: inline-flex;
  flex-direction: column;
  gap: 8px;
  width: 101px;
  align-items: center;
  font-size: 15px;
  line-height: 24px;
  color: #212325;
  text-align: center;
  margin-right: 8px;
  cursor: pointer;

  &:hover {
    span.title {
      color: var(--default);
    }
  }

  ${device.down.lg`
    padding: 8px 0;
    width: 80px;
    margin: 0;
    justify-self: center;
  `}
`;

const BackgroundImage = styled.div`
  position: relative;
  background-color: #fbfbfd;
  border-radius: 8px;
  border: 1px solid var(--cement-lighter);
  background-origin: content-box;
  background-position: ${props => props.position || '0px 0px'};

  > .hot {
    position: absolute;
    top: -4px;
    right: -9px;
    padding: 0 5px;
    border-radius: 4px;
    width: 32px;
    color: #fff;
    background-color: rgb(200, 21, 43);
    font-size: 9px;
    font-weight: 700;
    line-height: 14px;
  }

  ${props => {
    return device.up.lg(`
    width: 60px !important;
    height: 60px !important;
    padding: 4px;
    background-image: url('${Resources.images.staticUrl}/images/job-types/jobs-listing.png');
  `);
  }}

  ${props => {
    return device.down.lg(`
    width: 60px !important;
    height: 60px !important; 
    padding: 2px;
    background-image: url('${Resources.images.staticUrl}/images/job-types/jobs-listing.png');
    border: none;
    background-color: transparent;
  `);
  }}
`;

const ListingLinkItem = ({ item, setOpenPopup, sortValue }) => {
  const onViewAll = () => {
    setOpenPopup(true);
  };

  const position = item.icon_pos
    ? `-${item.icon_pos.x}px -${item.icon_pos.y}px`
    : '0px 0px';

  return (
    <Fragment key={item.id}>
      {item.id !== 0 ? (
        <ListingLinkItemWrapper
          href={getUrlWithQuery(item, sortValue)}
          className={item?.className || ''}
        >
          <BackgroundImage position={position}>
            {item.hot && <span className="hot">HOT</span>}
          </BackgroundImage>
          <span className="title">{item.name}</span>
        </ListingLinkItemWrapper>
      ) : (
        <ListingViewAllItemWrapper onClick={onViewAll}>
          <BackgroundImage position={position}>
            {item.hot && <span className="hot">HOT</span>}
          </BackgroundImage>
          <span className="title">{item.name}</span>
        </ListingViewAllItemWrapper>
      )}
    </Fragment>
  );
};
export default ListingLinkItem;
