import { device } from '@/styles/break-points';
import styled from 'styled-components';

const selectedColor = 'rgba(8, 74, 185, 1)';
const borderColor = 'rgba(218, 220, 223, 1)';

export const ContainerBusiness = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  ${device.up.lg`
    min-width: var(--employer-container-width);
  `}

  ${device.down.lg`
    gap: 1px;
    min-height: calc(100vh - 50px);
    background-color: var(--state-white);
  `}
`;

export const WrapperContent = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px 24px;
  background-color: var(--state-white);
  border-radius: 4px;
  ${device.down.lg`
    gap: 1px;
    height: 100%;  
    padding: 16px 12px;
  `}
`;
export const WrapperTitle = styled(WrapperContent)`
  ${device.down.lg`
     display: none;
  `}
`;
export const WrapperContentMain = styled(WrapperContent)`
  gap: 16px;

  h3 {
    font-size: 15px;
    font-weight: 700;
  }
`;

export const Title = styled.div`
  font-size: 20px;
  font-weight: 700;
`;
export const WrapperOrg = styled.div`
  display: flex;
  flex-direction: row;
  gap: 16px;
  ${device.down.lg`
    justify-content: center;
  `}
`;

export const OptionOrg = styled.div`
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  border: 1px solid;
  border-color: var(--gray30);
  width: 140px;
  height: 172px;
  align-items: center;
  cursor: pointer;
  ${device.down.lg`
    width: 160px;
  `}
  .logo {
    padding: 12px;
  }
`;

export const OptionOrgLabel = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  background-color: ${props => props.active && '#ECF6FE'};
  gap: 4px;

  width: 100%;
  padding: 12px 0px;
  border-top: 1px solid;
  border-color: var(--gray30);
  .icon {
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid;
    border-radius: 50%;
    cursor: pointer;
    border-color: ${props =>
      props.active ? `${selectedColor}` : ` ${borderColor}`};

    background-color: #ffff;
    .active {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background-color: ${selectedColor};
    }
  }
  .label {
    cursor: pointer;
    font-size: 14px;
    font-weight: 400;
    color: ${props => (props.active ? `${selectedColor}` : `#000000`)};
    ${device.down.lg`
     font-size: 13px;
  `}
  }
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
  max-width: 540px;
`;
export const WrapperButton = styled.div`
  width: 100%;
  margin-top: 8px;
  > button {
    width: 160px;
    &::after {
      top: auto !important;
      left: auto !important;
      right: auto !important;
      bottom: auto !important;
    }
  }
`;
