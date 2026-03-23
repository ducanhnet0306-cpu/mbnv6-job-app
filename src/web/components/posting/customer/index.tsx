import { useForm } from 'react-hook-form';
import { Constant } from '@/resources';
import { FC } from 'react';
import { Button } from '@/components/common/form';
import { InputText } from '@/components/common/recruit-ai';
import { validationPhone } from '@/utils/validations/validation-phone';

export type CustomerInfoProps = {
  record: Record<string, any>;
  setRecord: (record: Record<string, any>) => void;
  setDisplayType: (displayType: number) => void;
};

const inputs = [
  {
    id: 1,
    label: 'Họ và tên khách',
    input_type: 'text',
    is_required: true,
    name: 'contact_name',
    max_length: 150,
    is_max_length: true,
    message: 'họ và tên khách',
    placeholder: 'Họ và tên khách'
  },
  {
    id: 2,
    label: 'Số điện thoại khách',
    input_type: 'phone',
    is_required: true,
    name: 'phone',
    max_length: 11,
    is_max_length: true,
    message: 'số điện thoại khách',
    placeholder: 'Số điện thoại khách'
  }
];

const CustomerInfo: FC<CustomerInfoProps> = props => {
  const { setDisplayType, record, setRecord } = props;
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    getValues,
    clearErrors,
    control,
    trigger,
    setError,
    watch
  } = useForm({ mode: 'onBlur' });

  const submitForm = (data: Record<string, any>) => {
    let recordTemp = { ...record };
    recordTemp[Constant.posting.name] = data[Constant.posting.name];
    recordTemp[Constant.posting.phone] = data[Constant.posting.phone];
    setRecord(recordTemp);
    setDisplayType(1);
  };

  return (
    <div className="flex flex-col w-full max-w-[750px] max-lg:w-full max-lg:h-[calc(100vh-198px)]  m-auto  mb-[100px] my-0 max-lg:m-0 max-lg:mt-4 max-lg:bg-[--state-white] gap-6 max-lg:gap-4 max-lg:px-3 max-lg:py-4 ">
      <h4 className="w-full text-center max-lg:text-left text-[28px] max-lg:text-[15px] leading-[42px]  max-lg:leading-[22.5px] text-[#000] font-bold">
        Đăng tin cho khách
      </h4>
      <div className="w-full flex flex-col  bg-[--state-white] p-[33px] max-lg:p-0 gap-6">
        <p className="text-base leading-[24px] font-normal text-[#000]">
          Để có thể đăng tin cho khách ở muaban.net, bạn hãy nhập tên họ và số
          điện thoại.
        </p>

        <form
          className="w-full flex flex-wrap gap-6 max-lg:gap-4"
          id="update-info"
          autoComplete="off"
          onSubmit={handleSubmit(submitForm)}
        >
          {inputs.map(item => {
            return (
              <div key={item.id} className="w-full">
                <InputText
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
                  isPhone={item.name === 'phone' ? true : false}
                  validations={item.name === 'phone' ? validationPhone : null}
                />
              </div>
            );
          })}
          <div className="w-full flex items-center justify-center mt-2 max-lg:bt-0 max-lg:fixed  max-lg:bottom-0 max-lg:inset-x-0 max-lg:bg-[--state-white] lg:border-none border-t-[1px] border-solid border-[#EBEBF0] max-lg:p-3 max-lg:pb-4">
            <Button
              type="submit"
              variant="solidBlue"
              form="update-info"
              className="w-[240px] max-lg:w-full"
            >
              Tiếp tục
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerInfo;
