import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import styled from 'styled-components';

const checkColor = 'rgba(8, 74, 185, 1)';

export const WrapperReport = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 4px;
  border-radius: 8px;
  background-color: #fef8e9;
  padding: 8px 12px;
`;
const IconWarning = `${Resources.icon.staticUrl}/icons/warning-report-posing.svg`;
export const LogoWarning = styled.div`
  background-image: url(${IconWarning});
  width: 24px;
  height: 24px;
  background-size: 24px;
  background-position: center;
  background-repeat: no-repeat;
`;

export const Description = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  font-weight: 400;
  font-size: 14px;
  color: #000000;
  .warning-detail {
    color: #003a9b;
    cursor: pointer;
  }
`;
export const ContentModal = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  gap: 24px;
  color: #000000;
  ${device.down.lg`
    padding: 16px 12px;
  
  `}
`;

export const BlockDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 15px;
  font-weight: 700;
  .description {
    font-size: 14px;
    font-weight: 400;
  }
`;
export const FeedBackBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
export const ContentList = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  > label {
    cursor: pointer;
  }
`;

export const CheckBox = styled.input`
  background-color: var(--state-white);
  border: 1px solid var(--cement-light);
  appearance: none;

  outline: none !important;
  border-radius: 4px;
  cursor: pointer;
  &:hover {
    border-color: ${checkColor};
  }
  &:checked {
    background-image: url('/icons/warning-report-checked.svg');
    background-color: ${checkColor};
    border-color: ${checkColor};
  }
  &:disabled {
    border-color: var(--cement-light);
    background-color: var(--cement-lighter) !important;
    cursor: not-allowed;
  }
  width: 20px;
  height: 20px;
`;

export const WrapperButton = styled.div`
  width: 100%;
  ${device.down.lg`
    margin-bottom: 16px;
  `}
  ${props =>
    props?.isChildrenModal &&
    `${device.down.lg`
       margin-bottom: 50px;
  `}`}
`;
export const BlockInput = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  .description-inputs {
    font-size: 14px;
    font-weight: 400;
  }
`;
