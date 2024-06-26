import styled from 'styled-components';
import { InputDate } from './input-date-range';
import { InputEmail } from './input-email';
import { InputItem } from './input-item';
import { InputLocation } from './input-location';
import InputNumber from './input-number';
import { InputOption } from './input-option';
import { InputPhone } from './input-phone';
import { InputRadio } from './input-radio';
import { InputRange } from './input-range';
import InputText from './input-text';
import { InputArea } from './input-textarea';
import { OptionApi } from './option-api';
import { useFieldArray } from 'react-hook-form';
import { Fragment, useEffect } from 'react';
import { InputValidate } from './input-validate';
import { InputUpload } from './input-upload';
import { Constant } from '@/resources';
import { InputUploadAvatar } from './input-upload-avatar';
import InputTextValidate from './input-text-validate';
import InputWithError from '../jobseeker/edit-info/input-with-error-ai';

export const LabelGroup = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 16px 0;
  h3.label {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000;
  }
`;

export const ButtonAdd = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 6px;
  border: 1px solid #084ab9;
  padding: 8px 16px;
  cursor: pointer;

  .label {
    color: #084ab9;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
  }
`;

export const LineHRDot = styled.div`
  border-bottom: 1px solid #b1b3b5;
  width: 70%;
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
`;

const WrapperGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
const LineContent = styled.span`
  cursor: pointer;
  position: absolute;
  bottom: ${props => (props.bottom ? '12px' : '-20px')};
  cursor: pointer;
  > span {
    font-size: 12px;
    text-decoration: underline;
    font-weight: 400;
    color: #084ab9;
  }
`;
const WrapperLine = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  margin-top: ${props => (props.margin ? '16px' : 0)};
`;
const firstValue = {
  company_name: '',
  position: '',
  start_date: '',
  end_date: '',
  description: ''
};
export const InputGroup = props => {
  const { item, getValues, inputErrors, disableAdd } = props;

  const { fields, append, remove } = useFieldArray({
    control: props.control,
    name: item.name
  });

  useEffect(() => {
    if (fields.length === 0) {
      append(firstValue);
    }
  }, [append, fields.length]);

  const checkRenderCondition = () => {
    let isRender = false;
    const { field, value } = item.render_condition;
    const values = getValues();
    if (values[field] === value) {
      isRender = true;
    }
    return isRender;
  };

  if (item.render_condition && !checkRenderCondition()) {
    return null;
  }

  const handleAdd = () => {
    if (fields.length < 3) {
      append({
        company_name: '',
        position: '',
        start_date: '',
        end_date: '',
        description: ''
      });
    }
  };

  const getInputItem = (item, index, input) => {
    const result = JSON.parse(JSON.stringify(input));
    if (input.input_type === Constant.input_type.date_range) {
      result.start_date.name = `${item.name}.${index}.${input.start_date.name}`;
      result.end_date.name = `${item.name}.${index}.${input.end_date.name}`;
      result.name = `${input.name}_${index}`;
    } else {
      result.name = `${item.name}.${index}.${input.name}`;
    }

    return result;
  };

  const getReviewErrors = (field, index) => {
    // inputErrors của InputGroup có dạng [{ "field": [{ id, name, desc }] }]
    if (inputErrors?.length > 0) {
      const errors = inputErrors[index];
      if (errors && Object.keys(errors).length > 0) {
        return errors[field];
      }
    }
    return null;
  };
  const handleRemove = index => remove(index);

  return (
    <WrapperGroup>
      {fields.map((field, index) => (
        <Fragment key={field.id}>
          <Stack>
            {item.items.map(input => (
              <InputWithError
                key={input.id}
                inputErrors={getReviewErrors(input.name, index)}
                inputProps={{
                  item: getInputItem(item, index, input),
                  errors: props.errors,
                  setValue: props.setValue,
                  getValues,
                  clearErrors: props.clearErrors,
                  register: props.register,
                  setError: props.setError,
                  openOptions: props.openOptions,
                  jobConfig: props.jobConfig,
                  control: props.control,
                  watch: props.watch,
                  hiddenFields: props.hiddenFields,
                  trigger: props.trigger
                }}
              />
            ))}

            {fields.length > 0 && index !== 0 && !disableAdd && (
              <LineContent
                onClick={() => handleRemove(index)}
                bottom={index + 1 != fields.length ? 'bottom' : ''}
              >
                <span>Xoá công việc này</span>
              </LineContent>
            )}

            {index + 1 != fields.length && (
              <WrapperLine
                margin={fields.length > 0 && index !== 0 ? 'margin' : ''}
              >
                <LineHRDot />
              </WrapperLine>
            )}
          </Stack>
        </Fragment>
      ))}

      {!disableAdd && (
        <LabelGroup>
          {/* {item.label && <h3 className="label">{item.label} </h3>} */}

          <ButtonAdd onClick={handleAdd}>
            <img src="/icons/plus-blue.svg" alt="" />
            <span className="label">Thêm việc khác</span>
          </ButtonAdd>
        </LabelGroup>
      )}
    </WrapperGroup>
  );
};

export const InputRender = props => {
  const { item } = props;

  return (
    <>
      {
        {
          [Constant.input_type.text]: <InputText {...props} />,
          [Constant.input_type.option]: <InputOption {...props} />,
          [Constant.input_type.item]: <InputItem {...props} />,
          [Constant.input_type.textarea]: <InputArea {...props} />,
          [Constant.input_type.phone]: <InputPhone {...props} />,
          [Constant.input_type.email]: <InputEmail {...props} />,
          [Constant.input_type.option_api]: <OptionApi {...props} />,
          [Constant.input_type.range]: <InputRange {...props} />,
          [Constant.input_type.radio]: <InputRadio {...props} />,
          [Constant.input_type.location]: <InputLocation {...props} />,
          [Constant.input_type.group]: <InputGroup {...props} />,
          [Constant.input_type.number]: <InputNumber {...props} />,
          [Constant.input_type.date_range]: <InputDate {...props} />,
          [Constant.input_type.validate]: <InputValidate {...props} />,
          [Constant.input_type.upload]: <InputUpload {...props} />,
          [Constant.input_type.upload_avatar]: <InputUploadAvatar {...props} />,
          [Constant.input_type.text_validate]: <InputTextValidate {...props} />
        }[item.input_type]
      }
    </>
  );
};
