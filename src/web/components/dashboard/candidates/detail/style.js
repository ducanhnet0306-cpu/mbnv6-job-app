import { device, size } from '@/styles/break-points';
import styled from 'styled-components';

export const CandidateDetailWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: var(--state-white);
  width: 100%;
  border-radius: 4px;

  ${device.up.lg`
        width: 522px;
    `}
`;

export const Loading = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

export const Title = styled.div`
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;
  text-align: center;
  padding: 11px;
`;

export const WrapperCandidate = styled.div`
  position: relative;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (max-width: ${size.lg}px) {
    margin-bottom: 74px;
  }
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
  font-size: 15px;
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
  flex-wrap: wrap;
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

export const PhoneIcon = styled.div`
  background: url('/icons/phone-white.svg') center no-repeat;
  height: 19px;
  width: 19px;
`;

export const CallButton = styled.button`
  width: 100%;
  height: 40px;
  background-color: #084ab9;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  position: relative;

  a {
    text-align: center;
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }
`;

export const HeaderTitle = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px 0 8px;
`;

export const ModalFooter = styled.div`
  position: sticky;
  bottom: 0;
  background-color: #ffffff;
  z-index: 999;
  border-top: solid 1px #ebebf0;
  padding: 12px 16px 24px 16px;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;

  ${device.down.lg`
    width: 100%;
    position: fixed;
    padding: 8px 8px 24px 8px;
  `}
`;

export const CandidateInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: calc(100% - 88px);
`;

export const CandidateInfoWrapper = styled.div`
  width: 100%;
  display: flex;
  gap: 8px;
`;
