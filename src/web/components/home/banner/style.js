import { device } from "@/styles/break-points";
import { styled } from "styled-components";

export const BannerWrapper = styled.div`
  ${device.down.lg`
    display: none;
  `}
`;

export const BannerItem = styled.div`
  width: 990px;
  height: 250px;

  img {
    border-radius: 16px;
  }
`;
