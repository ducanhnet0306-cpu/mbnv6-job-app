import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const CandidateDetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  background-color: var(--state-white);
  width: 100%;
  border-radius: 4px;

  ${device.up.lg`
        width: 522px;
    `}
`;

export const Title = styled.div`
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;
  text-align: center;
  padding: 11px;
`;

export const WrapperCandidate = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const StatusCandidateWrapper = styled.div`
  width: 100%;
  display: flex;
  gap: 8px;
`;

export const StatusItem = styled.div`
  border: 1px solid #ecedef;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 4px 8px;
  cursor: pointer;
  width: max-content;
  white-space: nowrap;

  .circle {
    background-color: ${props => props.color && props.color};
    border-radius: 50%;
    width: 12px;
    height: 12px;
  }

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #64646d;
  }

  &.active {
    border: 1px solid ${props => props.color};
  }
`;

export const InfoDetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const TitleStyle = styled.div`
  font-size: 13px;
  font-weight: 700;
  line-height: 20px;
`;

export const InfoDetailItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2;
`;

export const InfoTitleWrapper = styled.div`
  display: flex;
  gap: 4px;

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #808089;
  }

  .verified {
    font-size: 10px;
    font-weight: 400;
    line-height: 15px;
    background-color: ${props => (props.verified ? '#078959' : '#BF1D28')};
    color: #fff;
    border-radius: 4px;
    padding: 0 4px;
    height: 15px;
    text-align: center;
  }
`;

export const InfoContent = styled.div`
  display: flex;
  gap: 4px;
  position: relative;

  .content {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }

  .icon {
    background: url('/icons/copy.svg') center no-repeat;
    width: 16px;
    height: 16px;
    cursor: pointer;
    position: relative;
  }

  .tips {
    &::after {
      content: 'Đã sao chép';
      position: absolute;
      top: -30px;
      right: -100px;
      padding: 6px 8px;
      font-size: 12px;
      background-color: #078959;
      border-radius: 8px;
      width: max-content;
      font-size: 13px;
      color: #fff;
    }
  }
`;

export const TagsWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;

  .tag-item {
    padding: 2px 8px;
    border-radius: 4px;
    background-color: #dcf4fd;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000000;
  }
`;

export const HideMobileView = styled.div`
  ${device.down.md`
        display: none;
    `}
`;
