import styled from 'styled-components';

export const StepWrapper = styled.div`
  display: flex;
  margin: 30px 0;
`;

export const StepContentWrapper = styled.div`
  width: 522px;
  border-radius: 8px;
  background-color: var(--state-white);
  margin: auto;
`;

export const StepContent = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  h3.step-title {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: var(--cement-darkest);
    text-align: center;
  }

  p.step-tip {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #212325;
  }
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: var(--gray-30);
`;

export const Content = styled.div`
  > h3.label {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #000;
    margin-bottom: 16px;
  }

  > p.tip {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #212325;
    margin-bottom: 16px;
  }
`;

export const RequiredTip = styled.div`
  display: flex;
  gap: 4px;

  .mark {
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #bf1d28;
  }

  .title {
    font-size: 12px;
    font-style: italic;
    font-weight: 400;
    line-height: 18px;
    color: #000;
  }
`;

export const StepButtonWrapper = styled.div`
  border-top: solid 1px #ebebf0;
  padding: 12px 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
