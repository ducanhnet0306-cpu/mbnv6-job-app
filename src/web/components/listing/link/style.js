import { Resources } from "@/resources";
import { device, size } from "@/styles/break-points";
import Link from "next/link";
import { styled } from "styled-components";

export const ListingLinkWrapper = styled.div`
  border-radius: 8px 8px 2px 2px;
  background-color: #fff;

  .slick-slider {
    padding: 32px 0;

    button.slick-arrow {
      width: 32px;
      height: 32px;

      &.slick-next {
        background-position: -38px -13px;
        right: -15px;
      }

      &.slick-prev {
        background-position: -66px -13px;
        left: -15px;
      }
    }

    .slick-dots {
      li:not(.slick-active) > button::before {
        color: #ecedef;
      }
    }
  }

  @media (max-width: ${size.lg}px) {
    .slick-slider {
      padding: 16px 0 34px 0;

      .slick-slide {
        padding: 0 4px;

        > div {
          display: flex;
          gap: 6px;

          &:nth-child(2) {
            margin-top: 8px;
          }
        }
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

  ${device.down.lg`
    width: 82px;
  `}
`;

const BackgroundImage = styled.div`
  position: relative;
  background-color: transparent;
  border-radius: 12px;
  border: 1px solid var(--cement-lighter);
  margin-bottom: 8px;
  background-origin: content-box;
  background-position: ${props => props.position};

  ${props => {
    return device.up.lg(`
    width: 72px !important;
    height: 72px !important;
    padding: 5px;
    background-image: url('${Resources.images.staticUrl}/images/static/${props.category}-desktop.png');
  `);
  }}

  ${props => {
    return device.down.lg(`
    width: 56px !important;
    height: 56px !important;
    padding: 7px;
    background-image: url('${Resources.images.staticUrl}/images/static/${props.category}-mobile.png');
  `);
  }}
`;

export const ListingLinkItem = ({ item, catId }) => (
  <ListingLinkItemWrapper href={item.url}>
    <BackgroundImage
      category={catId}
      position={`-${item.icon_pos?.x}px -${item.icon_pos?.y}px`}
    />
    <span>{item.name}</span>
  </ListingLinkItemWrapper>
);
