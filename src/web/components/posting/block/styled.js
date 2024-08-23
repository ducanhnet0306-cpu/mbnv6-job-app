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
  width: 100vw;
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
    gap: 16px;
    flex-direction: column;
    > div {
      &:last-of-type {
        border-radius: 8px 8px 0px 0px;
        box-shadow: 0px -3px 12px rgba(0, 0, 0, 0.08);
        > div {
          border-radius: 8px 8px 0px 0px;
        }
        ${device.down.lg`
       margin-bottom: 50px;
  `}
      }
    }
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

    ${device.down.lg`
max-width: 155px;
  `}
  }

  ${device.down.lg`
    z-index: 100;
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100vw;
    height: 68px;
  `}
`;

export const ButtonSubmit = styled.button`
  width: calc(50% - 5px);
  background: #0671ca;
  color: #fff;
  text-align: center;
  padding: 12px;
  border-radius: 24px;
  font-size: 16px;
  &:disabled {
    opacity: 0.4;
  }
`;
export const ButtonPreview = styled(ButtonSubmit)`
  background: transparent;
  color: #0671ca;
  border: 1px solid #0671ca;
`;
