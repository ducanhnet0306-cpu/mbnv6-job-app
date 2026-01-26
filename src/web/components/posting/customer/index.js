import { Button, ButtonVariant, Input, Label } from 'components/common/form';
import { CustomerWrapper, CustomerContentWrapper, ErrorSpan } from './style';

import { useForm } from 'react-hook-form';
import { validationsFullName, validationsPhone } from '@/utils/validation';
import { numberOnly } from '@/utils/common';
import { Constant } from '@/resources';
import { toast } from 'react-toastify';
const CustomerInfor = props => {
  const { setType, record, setRecord } = props;
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  const submitForm = data => {
    let recordTemp = { ...record };
    recordTemp[Constant.posting.name] = data[Constant.posting.name];
    recordTemp[Constant.posting.phone] = data[Constant.posting.phone];
    setRecord(recordTemp);
    setType(1);
  };

  return (
    <CustomerWrapper>
      <h4>Đăng tin cho khách</h4>
      <p>
        Để có thể đăng tin cho khách ở muaban.net, bạn hãy nhập tên họ và số
        điện thoại.
      </p>
      <form onSubmit={handleSubmit(submitForm)}>
        <CustomerContentWrapper>
          <Label htmlFor={Constant.posting.name}>
            Tên họ khách<span>*</span>
          </Label>
          <Input
            type="text"
            name={Constant.posting.name}
            placeholder="Nhập tên họ"
            {...register(Constant.posting.name, validationsFullName)}
            aria-invalid={!!errors[`${Constant.posting.name}`]}
          />
          {errors[`${Constant.posting.name}`] && (
            <ErrorSpan>{errors[`${Constant.posting.name}`].message}</ErrorSpan>
          )}
        </CustomerContentWrapper>
        <CustomerContentWrapper>
          <Label htmlFor={Constant.posting.phone}>
            Số điện thoại khách<span>*</span>
          </Label>
          <Input
            type="tel"
            name={Constant.posting.phone}
            placeholder="Nhập số điện thoại của khách"
            {...register(Constant.posting.phone, {
              ...validationsPhone,
              onChange: e => {
                setValue(e.target.name, numberOnly(e.target.value));
              }
            })}
            maxLength="10"
            aria-invalid={!!errors[`${Constant.posting.phone}`]}
          />
          {errors[`${Constant.posting.phone}`] && (
            <ErrorSpan>{errors[`${Constant.posting.phone}`].message}</ErrorSpan>
          )}
        </CustomerContentWrapper>
        <Button type="submit" variant={ButtonVariant.solidBlue}>
          Tiếp tục
        </Button>
      </form>
    </CustomerWrapper>
  );
};

export default CustomerInfor;
