import styled from 'styled-components';
import { device } from 'styles/break-points';

export const CustomerWrapper = styled.div`
  padding: 40px;
  margin: 0 auto;
  width: 668px;
  background-color: var(--state-white);

  h4 {
    margin-top: 4px;
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
    color: #000;
  }

  p {
    font-size: 15px;
    font-weight: 400;
    line-height: 22.5px;
    color: #000000;
  }

  form {
    margin-top: 24px;
    display: flex;
    flex-direction: column;
    gap: 24px;
    .wrapper-button {
      width: 200px;
      align-self: flex-end;
      > button {
        > img {
          padding: 2px;
        }
      }
      ${device.down.lg`
         position: absolute;
         bottom: 0px;
         left: 0;
         width: 100%;
         padding: 12px 16px 16px;
         border-top: 1px solid rgb(236, 237, 239);
        > button {
        > img {
         display: none;
        }
      }
      `}
    }
  }

  ${device.down.lg`
    width: 100%;
    padding: 20px;
    height: 100%;
    form {
      width: 100%;
    }
  `}
`;
export const CustomerContentWrapper = styled.div`
  margin-bottom: 24px;
  label {
    color: var(--cement-darker);
    font-size: 14px;
    font-weight: 700;
  }
  label > span {
    color: var(--state-negative);
    margin-left: 4px;
  }
`;
export const SubmitButton = styled.button.attrs(props => ({
  type: props.type
}))`
  border-radius: 24px;
  background: var(--rug-default);
  text-align: center;
  width: 100%;
  color: var(--state-white);
  font-weight: bold;
  font-size: 16px;
  padding: 13px;
  cursor: pointer;
`;

export const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;
