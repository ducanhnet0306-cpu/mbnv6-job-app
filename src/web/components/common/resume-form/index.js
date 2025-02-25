import React, { useEffect, useState } from 'react';
import { FormContainer, FormTitle, InputContent, WrapperButton } from './style';
import { Button, ButtonVariant } from '../form';
import { Resources } from '@/resources';
import { InputText } from '../recruit-ai';
import { useForm } from 'react-hook-form';
import { LIST_INPUT } from './data';
import { validationsEmail, validationsPhone } from '@/utils/validation';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { useRouter } from 'next/router';

const fieldNames = {
  name: 'name',
  phone: 'phone',
  email: 'email'
};

const FormFillJobseeker = 'form-fill-jobseeker';
const InputRender = props => {
  const { item } = props;

  const register =
    fieldNames.phone === item.name
      ? {
          ...props.register(fieldNames.phone, {
            ...validationsPhone()
          })
        }
      : fieldNames.email === item.name
      ? {
          ...props.register(fieldNames.email, {
            ...validationsEmail()
          })
        }
      : props.register;

  return <InputText {...props} showRequired={false} register={register} />;
};

const initialValues = {
  phone: '',
  name: '',
  email: ''
};

const ResumeForm = ({ isListing = false, isOpenDetail = false }) => {
  const router = useRouter();
  const {
    state: {
      user: { self, authorized, jobseeker }
    },
    dispatch
  } = useAppContext();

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

  const onSubmit = async data => {
    console.log('data >>>', data);

    checkInfo();
  };

  const checkInfo = async () => {
    // Chưa login
    if (!authorized) {
      // Điều hướng đến page Tạo hồ sơ
      onClickCreateJobseeker();
    } else {
      // Đã có hồ sơ -> điều hướng đến page Quản lý hồ sơ
      if (jobseeker) {
        redirectToJobseeker();
      } else {
        // Điều hướng đến page Tạo hồ sơ
        onClickCreateJobseeker();
      }
    }
  };

  const pushClickCreateProfileGA = () => {
    dataLayer.push({
      event: 'click_create_profile'
    });
  };

  const onClickCreateJobseeker = () => {
    pushClickCreateProfileGA();
    router.push(Resources.pages.createJobseeker);
  };

  const redirectToJobseeker = () => {
    router.push(Resources.pages.jobseeker);
  };

  return (
    <>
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
            {LIST_INPUT.map(item => {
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
                  trigger={trigger}
                />
              );
            })}
          </InputContent>
        </form>
        <WrapperButton isListing={isListing} isOpenDetail={isOpenDetail}>
          <Button
            type="submit"
            form={FormFillJobseeker}
            variant={ButtonVariant.solidGreen}
          >
            <span>Tạo hồ sơ miễn phí</span>
          </Button>
        </WrapperButton>
      </FormContainer>
    </>
  );
};

export default ResumeForm;
