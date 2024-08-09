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
        box-shadow: 0;
  `}
`;

export const CheckboxWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;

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
    font-weight: 400;
    line-height: 21px;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }
`;

export const OptionsWrapper = styled.div`
  display: flex;
  gap: 32px;
  align-items: center;
`;

export const Options = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 220px;
  height: 40px;
  padding: 0 6px;
  border-radius: 4px;
  border: 1px solid #dadcdf;
  cursor: pointer;

  > span {
    font-size: 14px;
    line-height: 21px;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }

  ${device.down.md`
    width: 108px;
    height: 32px;
  `}
`;

export const OptionsDisplayWrapper = styled.div`
  position: absolute;
  top: 44px;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  border-radius: 4px;
  background: #fff;
  box-shadow: 0px 1px 8px 0px rgba(0, 0, 0, 0.08);
  width: 220px;
  z-index: 10;

  ${device.down.md`
    top: 34px;
  `}
`;

export const DisplayItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;

  &:hover {
    background-color: #dbeeff;
    &:first-child {
      border-top-right-radius: 4px;
      border-top-left-radius: 4px;
    }
    &:last-child {
      border-bottom-left-radius: 4px;
      border-bottom-right-radius: 4px;
    }
  }

  .display_name {
    font-size: 14px;
    line-height: 21px;
  }

  .used {
    display: flex;
    width: 32px;
    height: 16px;
    padding: 0px 4px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 10px;
    background: #000;
    color: #ffffff;
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
  }

  .discount {
    display: flex;
    width: 32px;
    height: 16px;
    padding: 0px 4px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 10px;
    background: #d93843;
    color: #ffffff;
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
  }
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
