import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const PageContainer = styled.div`
  margin: 48px auto;
  width: 750px;
  max-width: 750px;
  ${device.down.md`
    margin: 0;
    height: 100vh;
  `}
  ${device.down.lg`
  width: 100%;
  `}
  overflow-x: hidden
`;

export const PostingWrapper = styled.div`
  padding: 24px;
  min-height: 75vh;
  position: relative;
  background-color: #f5f5f5;
  ${device.down.lg`
    padding: 0px;
    min-height: 93vh;
  `}
`;

export const PostingChoiceWrapper = styled.div`
  margin: 0 auto;
  width: 572px;
  padding-top: 30px;
  h4 {
    font-size: 24px;
    line-height: 28px;
    color: var(--default);
    padding-bottom: 20px;
  }
  ${device.down.lg`
    width: 100%;
    padding: 20px;
  `}
`;

export const PostingChoice = styled.ul`
  list-style: none;
`;

export const ChoiceItem = styled.li`
  border: 1px solid var(--default);
  background-color: var(--state-white);
  width: 100%;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  cursor: pointer;
  border-radius: 8px;
  p {
    color: var(--cement-darkest);
    font-weight: 700;
    position: relative;
  }
  > div {
    display: flex;
    align-items: center;
    width: 250px;
  }
  ${device.down.lg`
    height: 85px;
    p {
      &:after {
        display: none;
      }
    }
  `}
`;

export const InputRadio = styled.input`
  background-color: var(--state-white);
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  border: 2px solid var(--cement-light);
  appearance: none;
  margin: 0px 4px 0px 0px;
  padding: 0;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  &:checked {
    background-color: var(--default);
    border-color: var(--state-white);
    outline: 1px solid var(--default) !important;
    border: 4px solid var(--state-white) !important;
    &:disabled {
      outline-color: var(--cement-light) !important;
    }
  }
`;

export const StepWrapper = styled.div`
  width: 572px;
  margin: 0 auto;
  padding-bottom: 50px;
  ${device.down.lg`
    width: 100%;
  `}
`;

export const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;

export const AllWrapper = styled.div`
  ${device.down.lg`
    padding: 0 16px 30px 16px;
  `}
`;

export const StepAllLoading = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 280;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  opacity: 0.5;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const IconArrow = styled.div`
  width: 24px;
  height: 24px;
  /* background: url('${Resources.icon
    .staticUrl}/images/icon/24/arrow/right/lineal.svg') no-repeat center;
  background-size: cover;
  margin-left: 10px; */
`;

export const TitlePost = styled.div`
  width: 100%;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50px;
  padding: 10px 0px;
  h3 {
    font-size: 28px;
    font-weight: 700;
    color: #000000;
  }
`;
