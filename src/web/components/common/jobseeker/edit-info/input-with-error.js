import styled from 'styled-components';
import { InputGroup, InputRender } from '../../recruit/input-render';
import { Constant } from '@/resources';

const ErrorWrapper = styled.div`
  padding: 8px;
  border-radius: 4px;
  background-color: #ffe9e9;
`;

const ErrorList = styled.div`
  padding: 8px 4px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .title {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #bf1d28;
  }

  .error-title {
    margin-bottom: 4px;

    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #000000cc;
  }

  .error-desc {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #000000cc;
  }
`;

/** InputRender HOC, hiển thị phần lỗi vi phạm. */
const InputWithError = ({ inputErrors, inputProps, jobseeker }) => {
  const hasError = inputErrors?.length > 0;
  if (!hasError) {
    return <InputRender {...inputProps} />;
  }

  if (inputProps.item.input_type === Constant.input_type.group) {
    return <InputGroup {...inputProps} inputErrors={inputErrors} />;
  }

  return (
    <ErrorWrapper>
      <InputRender {...inputProps} hasReviewError jobseeker={jobseeker} />
      <ErrorList>
        <div className="title">Lỗi vi phạm</div>
        {inputErrors.map((err, index) => (
          <div key={err.id || index}>
            <div className="error-title">
              {index + 1}. {err.name}
            </div>
            <div className="error-desc">{err.desc}</div>
          </div>
        ))}
      </ErrorList>
    </ErrorWrapper>
  );
};

export default InputWithError;
