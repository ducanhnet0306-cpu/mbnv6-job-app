import styled from 'styled-components';
import { device } from '@/styles/break-points';

const LabelStyled = styled.label`
  display: inline-block;
  font-weight: ${props => (props.fontWeight ??= '700')};
  ${device.down.lg`
    font-size: 16px;
  `}
`;

const LabelBigStyled = styled(LabelStyled)`
  font-size: 24px;
`;

export const Label = props => {
  return <LabelStyled {...props}>{props.children}</LabelStyled>;
};

export const LabelBig = props => {
  return <LabelBigStyled {...props}>{props.children}</LabelBigStyled>;
};

export const LabelError = styled.span`
  color: var(--state-negative);
  font-size: 12px;
  display: flex;
  ${props => (props.floatLeft ? 'float: left;' : '')}
  &:empty {
    display: none;
  }
  &::before {
    content: '!';
    font-size: 10px;
    width: 16px;
    height: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--state-white);
    background: var(--state-negative);
    border-radius: 50%;
    margin-right: 2px;
    margin-top: 2px;
  }
`;

export const LabelRed = styled.span`
  color: var(--state-negative);
`;

export const LabelBlue = styled.span`
  color: var(--rug-default);
`;

export const LabelOrange = styled.span`
  color: var(--default);
`;
