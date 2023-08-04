import { Resources } from "@/resources";
import { device } from "@/styles/break-points";
import { styled } from "styled-components";

export const JobCardWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex: 1;
  padding: 16px;
  border: solid 1px #dadcdf;
  border-radius: 4px;
  position: relative;
  background-color: var(--state-white);

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
    flex-direction: column;
    padding: 12px;
    border: 0;
    border-bottom: solid 1px #e5e5e5;
    gap: 0;
  `}
`;

export const Cover = styled.div`
  width: 118px;
  height: 118px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 4px;
  }

  ${device.down.lg`
    width: 86px;
    height: 86px;
    img {
      border-radius: 2px;
    }
  `}
`;

export const DesktopWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  flex: 1;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
`;

export const JobOverview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const JobTitle = styled.span`
  font-size: 15px;
  line-height: 23px;
  color: #010203;

  a::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  ${device.down.lg`
    font-size: 14px;
    line-height: 21px;
  `}
`;

export const RecruiterName = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 14px;
  line-height: 21px;
  color: #64646d;

  span.verified {
    width: 16px;
    height: 16px;
    background-position: -596px -110px;
    border-radius: 50%;
    background-repeat: no-repeat;
    background-image: url(${Resources.icon.backgroundIcons});
  }

  ${device.down.lg`
    gap: 4px;
  `}
`;

export const Salary = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: #d14200;
`;

export const JobExtend = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  &.only-desktop {
    ${device.down.lg`
      display: none;
    `}
  }

  &.only-mobile {
    ${device.up.lg`
      display: none;
    `}
  }
`;

export const TimeAndLocationWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

export const TimeAndLocationItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  font-size: 13px;
  line-height: 19.5px;
  color: #64646d;
`;

export const FavoriteIcon = styled.span`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-repeat: no-repeat;
  background-image: url(${Resources.icon.backgroundIcons});
  background-position: -372px -196px;
  cursor: pointer;
  position: relative;
  z-index: 2;

  &:hover {
    background-color: rgba(255, 147, 98, 0.3);
  }
`;
