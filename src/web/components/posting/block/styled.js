import styled from 'styled-components';
import { device } from 'styles/break-points';
export const BlockTitle = styled.div`
  display: flex;
  align-items: center;
  font-size: 28px;
  font-weight: 700px;
`;

export const BlockWrapper = styled.div`
  margin: 0 auto;
  padding-bottom: 50px;
  width: 100%;
  height: 100%;

  ${device.up.lg`
  width: 750px;
   max-width: 750px;

  `}
`;

export const WrapperItem = styled.div`
  margin-top: 20px;
  .input-wrapper {
    display: flex;
    gap: 24px;
    flex-direction: column;
    > div {
      &:last-of-type {
        border-radius: 8px 8px 0px 0px;
        box-shadow: 0px -3px 12px rgba(0, 0, 0, 0.08);
        ${device.down.lg`
          box-shadow: none;
          border-radius: 0px;
       `}
        > div {
          border-radius: 8px 8px 0px 0px;
          ${device.down.lg`
          padding-bottom: 160px;
          border-radius: 0px;
       `}
        }
      }
    }
    ${device.down.lg`
  gap: 8px;
  `}
  }
  ${device.down.lg`
  margin-top: 0px;
  `}
`;

export const BlockFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 96px;
  padding: 24px 32px;
  background-color: #fff;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.08);
  border-radius: 0px 0px 8px 8px;
  border-top: 1px solid #ebebf0;
  > button {
    width: 200px;
  }

  ${device.down.lg`
        z-index: 100;
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 68px;
        margin: 0;
        padding: 12px 16px 16px 16px;
        gap: 5px;
  `}
`;
