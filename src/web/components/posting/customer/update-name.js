import { Button, ButtonVariant } from '@/components/common/form';
import { CustomerWrapper } from './style';
import { useForm } from 'react-hook-form';
import { Constant, Resources } from '@/resources';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { userServices } from '@/services';
import { InputText } from '@/components/common/recruit-ai';
import { validationsFullName } from '@/utils/validation';

const UpdateName = ({ user }) => {
  const router = useRouter();

  const {
    handleSubmit,
    setValue,
    control,
    watch,
    clearErrors,
    trigger,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  useEffect(() => {
    if (user.full_name && user.full_name != '') {
      setValue(Constant.posting.name, user.full_name);
    }
    if (user.phone && user.phone != '') {
      setValue(Constant.posting.phone, user.phone);
    }
  }, []);

  const submitForm = async data => {
    if (user.full_name != data[Constant.posting.name]) {
      const resp = await userServices.updateUsername({
        full_name: data[Constant.posting.name]
      });
      if (resp.success) {
        toast.success('Cập nhật thông tin thành công');
        if (user.phone == '') {
          router.push(
            `${Resources.pages.addPhone}#phone=${data[Constant.posting.phone]}`
          );
        } else {
          window.location.href = Resources.pages.postingFlow;
        }
      } else {
        toast.error(resp.error.message);
      }
    } else {
      router.push(
        `${Resources.pages.addPhone}#phone=${data[Constant.posting.phone]}`
      );
    }
  };

  return (
    <CustomerWrapper>
      <h4>Thêm thông tin</h4>

      <p>
        Để có thể đăng tin ở vieclam.net, bạn cần bổ sung Họ Tên và Số điện
        thoại
      </p>

      <form onSubmit={handleSubmit(submitForm)}>
        <InputText
          showRequired
          item={{
            name: Constant.posting.name,
            label: 'Họ và tên',
            is_required: true
          }}
          control={control}
          watch={watch}
          setValue={setValue}
          trigger={trigger}
          clearErrors={clearErrors}
          errors={errors}
          validations={validationsFullName()}
        />

        <InputText
          showRequired
          item={{
            name: Constant.posting.phone,
            label: 'Số điện thoại',
            is_required: true,
            max_length: 10,
            disabledWhenHasValue: !!user.phone
          }}
          control={control}
          watch={watch}
          setValue={setValue}
          trigger={trigger}
          clearErrors={clearErrors}
          errors={errors}
        />
        <div className="wrapper-button">
          <Button variant={ButtonVariant.solidBlue} type="submit">
            <span>Tiếp tục</span>
            <img alt="arrow" src="/icons/arrow-right-white.svg" />
          </Button>
        </div>
      </form>
    </CustomerWrapper>
  );
};

export default UpdateName;
