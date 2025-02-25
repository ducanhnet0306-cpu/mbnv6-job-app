import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

// Container chính của form
export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px 16px 24px 16px;
  border: solid 1px var(--gray30);
  border-radius: 8px;
  background-color: var(--state-white);
  position: relative;
  ${device.down.lg`
        margin-top:16px;
    `}
`;

// Phần tiêu đề của form
export const FormTitle = styled.div`
  font-size: 18px;
  line-height: 27px;
  font-weight: 400;
  b {
    font-weight: 700;
  }
`;

// Text in đậm
export const BoldText = styled.span`
  font-weight: 700;
`;

// Form element
export const FormElement = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

// Nhóm input
export const FormGroup = styled.div`
  width: 100%;
`;

// Input tùy chỉnh
export const StyledInput = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #dddddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
`;

export const InputContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${props =>
    props.isListing &&
    css`
      flex-direction: row;
      flex-wrap: wrap;
      ${device.down.lg`
       width: 100%;
       max-width: 100%;
       `}
    `}

  > div {
    width: 336px;
    max-width: 336px;

    ${device.down.lg`
      width: 100%;
      max-width: 100%;
   `}
  }
`;

export const WrapperButton = styled.div`
  display: flex;
  position: relative;

  ${props =>
    props.isListing &&
    css`
      ${device.up.lg`
       position: absolute;
       bottom: 24px;
       right: 16px;v
      `}
    `}
`;
