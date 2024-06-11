import { device, size } from '@/styles/break-points';
import styled, { css } from 'styled-components';
import { StyledInput } from '../common/recruit-ai/style';

export const StepWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin: 30px 0;

  ${device.down.md`
    margin: 0;
    height: 100vh;
    background-color: var(--state-white);
  `}
`;

export const StepContainer = styled.div`
  margin-bottom: 12px;
`;

export const StepContentWrapper = styled.div`
  width: 522px;
  border-radius: 8px;
  background-color: var(--state-white);
  margin: auto;

  ${device.down.md`
    width: 100vw;
    margin: 0;
  `}
`;

export const StepContent = styled.div`
  padding: 12px 16px 24px 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow: auto;

  @media (max-width: ${size.lg}px) {
    background-color: #fff;
    padding: 12px;
  }

  h3.step-title {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: var(--cement-darkest);
    text-align: center;
  }

  p.step-tip {
    font-size: 13px;
    font-weight: 400;
    line-height: 18px;
    color: #212325;
  }
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: var(--gray30);
`;

export const DividerUpload = styled.div`
  width: calc(100% + 32px);
  height: 1px;
  margin: 0px -16px;
  background-color: var(--gray30);

  ${device.down.md`
    width:0px;
    height: 0px;
  `}
`;

export const Content = styled.div`
  > h3.label {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #000;
    margin-bottom: 16px;
  }

  > p.tip {
    font-size: 13px;
    font-weight: 400;
    line-height: 18px;
    color: #212325;
    margin-bottom: 16px;
  }
  > p.tip-upload {
    font-size: 13px;
    font-weight: 400;
    line-height: 18px;
    color: #212325;
  }
  > span.info {
    font-size: 12px;
    font-weight: 400;
  }
`;

export const RequiredTip = styled.div`
  display: flex;
  gap: 4px;

  .mark {
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #bf1d28;
  }

  .title {
    font-size: 12px;
    font-style: italic;
    font-weight: 400;
    line-height: 18px;
    color: #000;
  }
`;

export const StepButtonWrapper = styled.div`
  border-top: solid 1px #ebebf0;
  padding: 12px 16px 24px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: sticky;
  bottom: 0;
  background-color: #fff;
  z-index: 2;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;

  ${device.down.md`
    position: fixed;
    border-radius: 0;
  `}
`;

export const StepUploadButtonWrapper = styled.div`
  padding: 12px 0px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: sticky;
  bottom: 0;
  background-color: #fff;
  z-index: 3;

  ${device.down.md`
    border-top: solid 1px #ebebf0;
    right: 0px;
    padding: 12px 16px 24px;
    position: fixed;
  `}
`;

export const LabelGroup = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  h3.label {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000;
  }
`;

export const ButtonAdd = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 6px;
  border: 1px solid #084ab9;
  padding: 3px 12px;
  cursor: pointer;

  .label {
    color: #084ab9;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
  }
`;

export const LineHRDot = styled.div`
  border-bottom: 1px dashed #b1b3b5;
  width: 291px;
  margin: 24px auto;
`;

export const SuccessWrapper = styled.div`
  padding: 16px;

  .toast {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #23a95d;
    margin-bottom: 16px;
  }

  .desc {
    font-size: 13px;
    font-weight: 400;
    line-height: 18px;
    color: #212325;
    margin-bottom: 16px;
  }

  .count-down {
    margin-bottom: 24px;

    font-size: 13px;
    font-weight: 400;
    line-height: 18px;

    .time {
      font-weight: 700;
    }
  }

  .img {
    text-align: center;
  }
`;

export const ProcessBarWrapper = styled.div`
  width: 100%;
  .step-name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000;

    margin-bottom: 4px;
  }

  .steps {
    display: flex;
    gap: 4px;
    width: 100%;

    .step-item {
      width: 100%;
      height: 4px;
      border-radius: 4px;
      background-color: var(--gray30);

      &.active {
        background-color: #00846b;
      }
    }
  }
  .tooltip {
    position: relative;
  }
`;

export const SeoWrapper = styled.div`
  @media (max-width: ${size.md}px) {
    padding-bottom: ${props => (props.isUploadStep ? '125px' : '80px')};
  }
`;

export const WrapperTooltip = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const TooltipApply = styled.div`
  background: #454749;
  padding: 4px;
  border-radius: 4px;
  padding: 6px;
  position: relative;
  top: -10px;
  min-width: 80px;
  max-width: 80px;
  line-height: 13.8px;
  text-align: center;
  display: flex;
  flex-wrap: nowrap;
  span {
    font-family: Arial;
    font-size: 12px;
    color: #ffffff;
    font-weight: 400;
  }

  &::before {
    z-index: 1;
    content: ' ';
    width: 9px;
    height: 9px;
    background-color: var(--cement-darker);
    border: solid transparent;
    position: absolute;
    clip-path: polygon(50% 85%, 100% 0, 0 0);
    bottom: -12px;
    left: 40%;
    ${props =>
      props.positionBottom &&
      css`
        top: -11px;
        bottom: 0px;
        clip-path: polygon(50% 0, 100% 100%, 0 100%);
      `}
  }
`;

export const WrapperDescription = styled.div`
  width: 75%;
  ${device.down.md`
    width: 100%;
  `}
`;

export const LoadingContent = styled.div`
  height: 677px;

  ${device.down.lg`
    height: calc(100vh - 45px);
  `}
`;
