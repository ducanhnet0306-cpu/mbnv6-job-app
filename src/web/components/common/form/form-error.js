import styled from 'styled-components';

export const InputError = styled.p`
  margin-top: ${props => (props.marginTop ? `${props.marginTop}px` : '4px')};
  color: var(--text-error);
  font-size: 12px;
  line-height: 18px;
`;
