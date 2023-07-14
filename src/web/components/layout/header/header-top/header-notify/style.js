import styled from "styled-components";

export const SpinnerWrapper = styled.div`
  position: absolute;
  width: 372px;
  top: 200px;
  right: 0px;
  z-index: 104;
  &.block-spinner {
    position: absolute;
  }
`

export const HeaderNotifyWrapper = styled.div`
  position: absolute;
  top: 32px;
  right: 0px;
  width: 372px;
  border-radius: 8px;
  background-color: var(--state-white);
  box-shadow: 4px 4px 16px rgba(0, 0, 0, 0.08);
  cursor: default;
  overflow: hidden;
  z-index: 9000;
`;

export const HeaderNotifyReadMore = styled.div`
  height: 40px;
  background-color: var(--state-white);
  display: flex;
  justify-content: center;
  align-items: center;
  border-top: 1px solid var(--cement-light);
  p {
    cursor: pointer;
    color: var(--default);
    font-size: 12px;
  }
`
