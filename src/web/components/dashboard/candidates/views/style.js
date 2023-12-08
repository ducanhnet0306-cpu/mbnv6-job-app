import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const CandidateMobileViewWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 0 12px;
  margin-bottom: 24px;
`;

export const CandidateMobileViewItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #fff;
  padding: 12px 8px;
  border-radius: 8px;
  border: 1px solid #dadcdf;
  gap: 8px;
  position: relative;

  ${device.down.md`
    padding: 8px;
  `}
`;

export const CandidatesWrapper = styled.div`
  display: flex;
  align-items: center;
  height: fit-content;
`;

export const CandidatesContent = styled.div`
  width: max-content;
  border-radius: 16px;
  border: 1px solid #0c7699;
  background-color: #edf8fc;
  padding: 2px 8px 2px 8px;
  color: #0c7699;
  height: fit-content;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
`;

export const GoodCandidateBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border-radius: 8px;
  background: #084ab9a6;
  padding: 1px 5px;

  position: absolute;
  left: 6px;
  bottom: 4px;

  span {
    font-size: 10px;
    line-height: 18px;
    color: #fff;
  }
`;
