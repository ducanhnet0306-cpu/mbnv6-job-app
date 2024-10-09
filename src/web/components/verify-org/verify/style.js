import styled from 'styled-components';

export const VerifyComponentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const VerifyComponentLevel = styled.div`
  border-bottom: 1px solid #ecedef;
  width: 100%;
`;

export const VerifyComponentLevelItem = styled.div`
  margin: 0 24px;
  display: flex;
`;

export const Level = styled.div`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: ${props => (props.isActive ? 'var(--default)' : '#808089')};
  width: 127px;
  padding: 8px 12px;
  cursor: pointer;
  border-bottom: ${props =>
    props.isActive ? '1px solid var(--default)' : 'none'};
`;

export const Level2Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 0 24px;
`;

export const LevelContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const LevelContentItem = styled.div`
  display: flex;
  flex-direction: column;

  .title {
    display: flex;
    gap: 12px;
    align-items: center;

    .circle {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #b1b3b5;
    }

    .content {
      font-size: 13px;
      font-weight: 700;
      line-height: 19.5px;

      .required {
        color: #bf1d28;
      }
    }
  }

  .value {
    border-left: 1px solid #b1b3b5;
    padding: 12px 20px 16px 12px;
    margin-left: 3px;
    display: flex;
    gap: 8px;
    flex-direction: column;

    button {
      span {
        font-size: 14px;
        font-weight: 700;
        line-height: 21px;
      }
    }

    .note {
      font-size: 12px;
      line-height: 18px;
      color: #64646d;
    }

    input {
      max-width: 472px;
    }
  }
`;
