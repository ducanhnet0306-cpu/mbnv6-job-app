import { device } from '@/styles/break-points';
import styled from 'styled-components';

// Container chính của form
export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px 16px 24px 16px;
  border: solid 1px var(--gray30);
  border-radius: 8px;
  background-color: var(--state-white);

  ${device.down.lg`
        margin-top:16px;
    `}
`;

// Phần tiêu đề của form
export const FormTitle = styled.div`
  font-size: 16px;
  line-height: 1.4;

  p {
    margin: 0;
    padding: 0;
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
