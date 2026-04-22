import { Button } from '@/components/common/form';
import { CustomerWrapper } from './style';
import { useForm } from 'react-hook-form';
import { Constant, Resources } from '@/resources';
import { toast } from 'react-toastify';
import { useCallback, useEffect } from 'react';
import { userServices } from '@/services';
import { InputText } from '@/components/common/recruit-ai';
import { validationsFullName } from '@/utils/validation';
import { userAction } from '@/context/actions/user-action';
import { useAppContext } from '@/context';
import { useRouter } from 'next/navigation';

const UpdateName = ({ user }) => {
  const router = useRouter();
  const { dispatch } = useAppContext();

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

  const submitForm = useCallback(
    async data => {
      const name = data[Constant.posting.name];
      const phone = data[Constant.posting.phone];

      const isChangeName = user.full_name !== name;
      const isEmptyPhone = user.phone === '';

      const handlePhoneFlow = async () => {
        const { success, response } = await checkPhoneExist(phone);

        if (!success) {
          toast.error(response?.error?.message);
          return;
        }

        if (response?.data) {
          toast.error('Số điện thoại đã tồn tại, vui lòng nhập số khác');
          return;
        }

        router.push(`${Resources.pages.addPhone}#phone=${phone}`);
      };

      // Update name nếu cần
      if (isChangeName) {
        const resp = await userServices.updateUsername({
          full_name: name
        });

        if (!resp?.success) {
          toast.error(resp?.error?.message);
          return;
        }

        toast.success('Cập nhật thông tin thành công');
        getSelf();
      }

      // Chỉ check phone khi chưa có phone
      if (isEmptyPhone) {
        await handlePhoneFlow();
        return;
      }

      // Có phone rồi → đi tiếp
      window.location.href = Resources.pages.postingFlow;
    },
    [user, router]
  );

  const getSelf = async () => {
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });
    }
  };

  const checkPhoneExist = async phone => {
    const resp = await userServices.checkPhoneExist({ phone });
    return {
      success: resp.success,
      response: resp
    };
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
          <Button variant={'solidBlue'} type="submit">
            <span>Tiếp tục</span>
            <img alt="arrow" src="/icons/arrow-right-white.svg" />
          </Button>
        </div>
      </form>
    </CustomerWrapper>
  );
};

export default UpdateName;
