import React, { useState } from 'react';
import {
  FormContainer,
  FormTitle,
  BoldText,
  FormElement,
  FormGroup,
  StyledInput,
  WrapperInput,
  InputContent,
  WrapperButton
} from './style';
import { Button, ButtonVariant } from '../form';
import { Constant } from '@/resources';
import { InputEmail, InputText } from '../recruit-ai';
import { useForm } from 'react-hook-form';
import { listInput } from './data';
import { validationsPhone } from '@/utils/validation';

const fieldNames = {
  name: 'name',
  phone: 'phone',
  email: 'email'
};

const FormFillJobseeker = 'form-fill-jobseeker';
const InputRender = props => {
  const { item } = props;

  return (
    <>
      {
        {
          [Constant.input_type.text]: <InputText {...props} />,

          [Constant.input_type.phone]: (
            <InputText
              {...props}
              register={
                fieldNames.phone === item.name
                  ? {
                      ...props.register(fieldNames.phone, {
                        ...validationsPhone()
                      })
                    }
                  : props.register
              }
            />
          ),
          [Constant.input_type.email]: <InputEmail {...props} />
        }[item.input_type]
      }
    </>
  );
};

const initialValues = {
  name: '',
  phone: '',
  email: ''
};

const ResumeForm = ({ isListing = false }) => {
  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    register,
    control,
    trigger,
    watch,
    setError,
    formState: { errors }
  } = useForm({
    mode: 'onBlur',
    defaultValues: initialValues
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const onSubmit = async data => {
    // Xử lý logic gửi form
    console.log('Form submitted:', data);
  };

  return (
    <FormContainer>
      <FormTitle>
        Tạo hồ sơ ngay tiếp cận hơn <b>1000+ doanh nghiệp</b> chất lượng!
      </FormTitle>

      <form
        onSubmit={handleSubmit(onSubmit)}
        autoComplete="off"
        id={FormFillJobseeker}
      >
        <InputContent isListing={isListing}>
          {listInput.map((item, index) => {
            return (
              <InputRender
                key={item.id}
                item={item}
                errors={errors}
                setValue={setValue}
                getValues={getValues}
                clearErrors={clearErrors}
                register={register}
                control={control}
                watch={watch}
                setError={setError}
                setVerified={() => {}}
                trigger={trigger}
                isPhone={item.name === fieldNames.phone ?? false}
              />
            );
          })}
        </InputContent>
      </form>
      <WrapperButton isListing={isListing}>
        <Button
          type="submit"
          form={FormFillJobseeker}
          variant={ButtonVariant.solidGreen}
        >
          <span>Tạo hồ sơ miễn phí</span>
        </Button>
      </WrapperButton>
    </FormContainer>
  );
};

export default ResumeForm;
