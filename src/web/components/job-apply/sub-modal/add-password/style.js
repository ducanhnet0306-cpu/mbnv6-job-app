import styled from 'styled-components';

export const RegisterPasswordContent = styled.div`
  padding: 16px;
  background-color: var(--state-white);
  border-radius: 0 0 16px 16px;

  form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .notice {
    color: #000;
    font-size: 13px;
    line-height: 20px;
    text-align: center;

    .special {
      color: #084ab9;
      text-decoration-line: underline;
    }
  }

  .notice-important {
    color: #64646d;
    font-size: 10px;
    line-height: 15px;
    margin-top: 4px;
    text-align: center;
  }
`;

const eyeIcon = '/icons/eye-close.svg';
const eyeCloseIcon = '/icons/eye.svg';
export const EyeIcon = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  background: url(${props => (props.show ? eyeCloseIcon : eyeIcon)}) center
    no-repeat;
`;
