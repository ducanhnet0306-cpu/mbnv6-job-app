import styled from 'styled-components';
import { device } from 'styles/break-points';

export const CustomerWrapper = styled.div`
  padding: 40px;
  margin: 0 auto;
  width: 668px;
  background-color: var(--state-white);
  h4 {
    font-size: 24px;
    color: var(--default);
  }
  p {
    font-size: 16px;
    color: var(--cement-darkest);
    margin-bottom: 24px;
    margin-top: 8px;
  }
  form {
    width: 492px;
    margin: 0 auto;
  }
  ${device.down.lg`
    width: 100%;
    padding: 20px;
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
