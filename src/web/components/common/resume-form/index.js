import React from 'react';
import { FormContainer, FormTitle, InputContent, WrapperButton } from './style';
import { Button, ButtonVariant } from '../form';
import { Constant, Resources } from '@/resources';
import { InputText } from '../recruit-ai';
import { useForm } from 'react-hook-form';
import { LIST_INPUT } from './data';
import { validationsEmail, validationsPhone } from '@/utils/validation';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import { storage } from '@/browser/storage';
import queryString from 'query-string';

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

const fieldNames = {
  name: 'full_name',
  phone: 'phone',
  email: 'email'
};

const initialValues = {
  [fieldNames.name]: '',
  [fieldNames.phone]: '',
  [fieldNames.email]: ''
};

const ResumeForm = ({ isListing = false, isOpenDetail = false }) => {
  const router = useRouter();
  const {
    state: {
      user: { authorized, jobseeker }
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
    if (!jobseeker) {
      storage.setCache(Constant.storageKey.jobseeker_data, {
        record: data
      });
    }
    await checkInfo();
  };

  const checkInfo = async () => {
    // Chưa login
    if (!authorized) {
      // Điều hướng đến page Tạo hồ sơ
      onClickCreateJobseeker();
    } else {
      if (!jobseeker) {
        // Điều hướng đến page Tạo hồ sơ
        onClickCreateJobseeker();
      } else {
        // Đã có hồ sơ -> điều hướng đến page Quản lý hồ sơs
        redirectToJobseeker();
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
    router.push({
      pathname: Resources.pages.createJobseeker,
      hash: queryString.stringify({ is_listing_candidate: true })
    });
  };

  const redirectToJobseeker = () => {
    router.push(Resources.pages.jobseeker);
  };

  return (
    <>
      <FormContainer isListing={isListing}>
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
