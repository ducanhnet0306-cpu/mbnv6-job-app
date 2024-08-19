import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const PurchaseDisplayWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-bottom: 32px;

  ${device.down.md`
      margin-bottom: 8px;
  `}
`;

export const ShowDisplay = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 12px;
  border-radius: 4px;
  background: #ffffff;
  box-shadow: 0px 1px 8px 0px rgba(0, 0, 0, 0.12);

  ${device.down.md`
      box-shadow: none;
      gap: 12px;
  `}
`;

export const CheckboxWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;
  width: fit-content;

  > p {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;

    ${device.down.md`
      font-size: 14px;
      line-height: 21px;
    `}
  }
`;

export const DisplayInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  > p {
    font-size: 14px;
    line-height: 21px;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }

  .show-required {
    > p {
      font-size: 12px;
      line-height: 18px;
    }
  }
`;

export const OptionsWrapper = styled.div`
  display: flex;
  gap: 32px;
  align-items: center;
`;

export const UnitPriceWrapper = styled.div`
  display: flex;
  gap: 4px;
  > span {
    font-size: 14px;
    line-height: 21px;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }
`;

export const UnitPrice = styled.div`
  color: #084ab9;
  font-size: 15px;
  font-weight: 700;
  line-height: 22px;

  > span {
    color: #084ab9;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
  }

  ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
`;

export const InfoDisplay = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  > p {
    font-size: 12px;
    line-height: 18px;
  }
`;
