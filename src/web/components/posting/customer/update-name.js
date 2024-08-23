import { Button, ButtonVariant, Input, Label } from 'components/common/form';
import {
  CustomerWrapper,
  CustomerContentWrapper,
  SubmitButton,
  ErrorSpan
} from './style';

import { useForm } from 'react-hook-form';
import { validationsFullName, validationsPhone } from 'utils/validation';
import { Constant, Resources } from 'resources';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { userServices } from '@/services';

const UpdateName = props => {
  const { self, user } = props;
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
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
    // if (user.full_name != data[Constant.posting.name]) {
    //   const resp = await userServices.updateUsername({
    //     full_name: data[Constant.posting.name]
    //   });
    //   if (resp.success) {
    //     toast.success('Cập nhật thông tin thành công');
    //     if (user.phone == '') {
    //       router.push(
    //         `${Resources.pages.phoneAdd}#phone=${data[Constant.posting.phone]}`
    //       );
    //     } else {
    //       window.location.href = Resources.pages.post;
    //     }
    //   } else {
    //     toast.error(resp.error.message);
    //   }
    // } else {
    //   router.push(
    //     `${Resources.pages.phoneAdd}#phone=${data[Constant.posting.phone]}`
    //   );
    // }
  };

  return (
    <CustomerWrapper>
      <h4>Thêm thông tin</h4>
      <p>
        Để có thể đăng tin ở vieclam.net, bạn cần bổ sung Họ Tên và Số điện
        thoại
      </p>
      <form onSubmit={handleSubmit(submitForm)}>
        <CustomerContentWrapper>
          <Label htmlFor={Constant.posting.phone}>
            Số điện thoại<span>*</span>
          </Label>
          <Input
            type="text"
            {...register(Constant.posting.phone, validationsPhone)}
            placeholder="Nhập số điện thoại"
            aria-invalid={!!errors[`${Constant.posting.phone}`]}
            readOnly={self.phone != ''}
          />
          {errors[`${Constant.posting.phone}`] && (
            <ErrorSpan>{errors[`${Constant.posting.phone}`].message}</ErrorSpan>
          )}
        </CustomerContentWrapper>
        <CustomerContentWrapper>
          <Label htmlFor={Constant.posting.name}>
            Họ và Tên<span>*</span>
          </Label>
          <Input
            type="text"
            placeholder="Nhập tên họ"
            {...register(Constant.posting.name, validationsFullName)}
            aria-invalid={!!errors[`${Constant.posting.name}`]}
          />
          {errors[`${Constant.posting.name}`] && (
            <ErrorSpan>{errors[`${Constant.posting.name}`].message}</ErrorSpan>
          )}
        </CustomerContentWrapper>

        <Button variant={ButtonVariant.solidBlue} type="submit">
          Tiếp tục
        </Button>
      </form>
    </CustomerWrapper>
  );
};

export default UpdateName;
