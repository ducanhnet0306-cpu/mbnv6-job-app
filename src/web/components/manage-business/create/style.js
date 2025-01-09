import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const WrapperContent = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px 24px;
  background-color: var(--state-white);
  border-radius: 4px;
  ${device.down.lg`
    height: 100%;  
  `}
`;

export const WrapperContentMain = styled.div`
  display: flex;
  flex-direction: column;
  background-color: var(--state-white);
  border-radius: 4px;
  gap: 16px;
  max-width: 540px;
  ${device.down.lg`
    height: 100%; 
  `}
  form {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
`;

export const Title = styled.h2`
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  ${device.down.lg`
    display: none;
  `}
`;

export const Loading = styled.div`
  height: 219px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
`;

export const ContentListInput = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const WrapperButton = styled.div`
  width: 100%;
  background-color: var(--state-white);
  display: flex;
  justify-content: ${props =>
    props.isLeftButton ? 'space-between' : 'flex-end'};
  align-items: stretch;

  ${device.down.lg`
    width: 100%;
    position: fixed;
    left: 0;
    bottom: 0;
    padding: 12px 16px 16px;
    border-top: 1px solid #EBEBF0;
  `}

  > button {
    &.button-left {
      padding: 8px 16px;
      width: 155px;
      color: #02296a;
      ${device.up.lg`
       width: 122px;
       padding: 8px 20px 8px 12px;
      `}
    }
    &.button-right {
      padding: 8px 16px;
      width: 165px;
      ${device.up.lg`
       width: 122px;
        padding: 8px 12px 8px 20px;
        &.center {
          padding: 8px 16px;
        }
      `}
    }
  }
`;

export const ContainerPage = styled.div`
  display: flex;
  flex-direction: column;
  background-color: var(--state-white);
  gap: 24px;
  padding: 24px 32px;
  border-radius: 4px;
  position: relative;
  min-height: 835px;
  ${props =>
    props.isOnboard
      ? css`
          gap: 16px;
          padding: 24px 64px;
          ${device.down.lg`
          padding: 16px 12px;
      `}
        `
      : css`
          ${device.down.lg`
           padding: 16px 14px;
      `}
        `}

  ${device.down.lg`
    min-height: calc(100vh - 50px);
    padding-bottom: 100px;
  `}
`;

export const StepContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  h2 {
    font-size: 15px;
    font-weight: 700;
    line-height: 24px;
  }
`;

export const ProcessBar = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  height: 12px;
  .process-item {
    width: 100%;
    background-color: #ecedef;
    border-radius: 2px;
    &.active {
      background-color: #00ab56;
    }
  }
`;

export const ContentUnlink = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 5px;
  gap: 8px;
  p {
    font-size: 14px;
    line-height: 21px;
    font-weight: 400;
  }
`;

export const PopupWrapper = styled.div`
  .modal-content {
    margin: 0 12px;
  }
`;
