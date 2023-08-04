import { device } from "@/styles/break-points";
import { styled } from "styled-components";

export const LatestJobWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-radius: 12px;
  border: solid 1px #dfe7eb;
  padding: 16px 0 24px 0;
  background-color: #fff;

  ${device.down.lg`
    padding: 0;
    padding-bottom: 24px;
    gap: 16px;
    border-radius: 0;
  `}
`;

export const LatestJobListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    gap: 0;
  `}
`;

export const LatestJobViewMore = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: center;
  align-self: center;
  width: 250px;
  height: 40px;
  padding: 8px 16px;
  border-radius: 8px;
  background-color: #edf8fc;

  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: var(--default);
`;

export const LatestJobTitle = styled.h2`
  padding: 0 16px;
  display: flex;
  gap: 12px;
  align-items: center;

  ${device.down.lg`
    padding: 16px;
    border-bottom: solid 1px #e5e5e5;
  `}
`;

export const LatestJobList = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 16px;
  padding: 0 8px;

  ${device.down.lg`
    padding: 0;
    flex-direction: column;
    gap: 1px;
  `}
`;
