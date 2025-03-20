import styled, { css } from 'styled-components';
import { device } from 'styles/break-points';

const StyledWrapper = css`
  display: flex;
  padding: 12px 16px;
  flex-direction: column;
  gap: 4px;
  background-color: #fffced;
  border-radius: 8px;
  border: 1px solid #ffe880;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  width: 100%;
  ${device.down.lg`
     padding: 8px;
  `}
`;

export const WrapperBlock = styled.div`
  ${StyledWrapper}

  .title {
    font-size: 13px;
    line-height: 20px;
    font-weight: 700;
  }

  ul {
    margin-left: 20px;
    li b {
      color: #078959;
      font-weight: 700;
    }
  }
`;

export const ButtonContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  justify-content: center;

  .btn-create {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    width: 98px;
    height: 40px;
    padding: 8px 16px;
    font-size: 15px;
    line-height: 21px;
    font-weight: 700;
    background-color: #02296a;
    color: var(--state-white);
    cursor: pointer;
  }
  .btn-reload {
    color: #003a9b;
    text-decoration: underline;
    font-size: 13px;
    line-height: 20px;
    font-weight: 400;
    cursor: pointer;
  }
`;

export const WaitingWrapper = styled.div`
  ${StyledWrapper}
  flex-direction: row;
  align-items: center;
  gap: 8px;
  img {
    width: 48px;
    height: 48px;
  }
  > span {
    font-size: 13px;
    line-height: 20px;
    font-weight: 400;
  }
  ${device.down.lg`
     padding: 12px 16px;
  `}
`;
