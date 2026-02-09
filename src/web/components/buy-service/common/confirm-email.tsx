import { Button } from '@/components/common/form';
import OTPInput from '@/components/common/otp-input';
import { OTPCountdown } from '@/components/common/otp-input/style';
import Popup, { PopupType } from '@/components/common/popup';
import { InputEmail } from '@/components/common/recruit-ai';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { useCountdown } from '@/hooks/use-countdown';
import { userServices } from '@/services';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

interface ConfirmEmailProps {
  open: boolean;
  onClose: (success: boolean) => void;
  email?: string;
}

interface FormValues {
  email: string;
  otp: string;
}

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
  };
}

const INPUT_STEP = {
  email: 'email',
  verify: 'verify'
} as const;

const ItemEmail = {
  id: 1,
  label: 'Email',
  input_type: 'email',
  is_required: false,
  name: 'email',
  max_length: '150',
  is_max_length: true
};

const FormId = 'verify-email';

const ConfirmEmail: React.FC<ConfirmEmailProps> = ({
  open,
  onClose,
  email = ''
}) => {
  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();
  const [step, setStep] = useState<
    (typeof INPUT_STEP)[keyof typeof INPUT_STEP]
  >(INPUT_STEP.email);
  const { counter, resetCounter } = useCountdown(0);
  const [isDisable, setIsDisable] = useState(false);

  const getValue = <K extends keyof FormValues>(field: K) => getValues(field);

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    getValues,
    control,
    trigger,
    formState: { errors },
    watch,
    setError,
    reset
  } = useForm<FormValues>({
    mode: 'onBlur',
    defaultValues: { email, otp: '' }
  });

  const onSubmit = async () => {
    setIsDisable(true);

    if (step === INPUT_STEP.email) {
      await sendOtp();
      setStep(INPUT_STEP.verify);
      resetCounter(60);
    } else {
      const resp = await verifyOtp();
      if (resp.success) {
        toast.success('Bổ sung thông tin email thành công');
        await getSelf();
        await getLoginInfo();
        onClose(true);
      } else {
        setError('otp', { type: 'custom', message: resp.error?.message });
      }
    }

    setIsDisable(false);
  };

  const sendOtp = async (): Promise<ApiResponse> => {
    return userServices.emailSend({
      email: getValue('email'),
      is_service_free: true,
      site_id: 1
    });
  };

  const handleSendOtp = async () => {
    const resp = await sendOtp();
    if (resp.success) {
      resetCounter(60);
      toast.success(
        <div dangerouslySetInnerHTML={{ __html: resp.data.message }} />,
        { autoClose: 20000 }
      );
    } else {
      reset({ otp: getValue('otp') });
    }
  };

  const verifyOtp = async (): Promise<ApiResponse> => {
    return userServices.emailVerifySelf({
      email: getValue('email'),
      otp: getValue('otp')
    });
  };

  const getSelf = async () => {
    const resp: ApiResponse = await userServices.getSelf();
    if (resp.success) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });
    }
  };

  const getLoginInfo = async () => {
    const resp: ApiResponse = await userServices.getLoginInfo();
    if (resp.success) {
      dispatch({
        type: userAction.SET_LOGIN_INFO,
        payload: { loginInfo: { ...resp.data } }
      });
    }
  };
  return (
    <>
      <Popup
        open={open}
        onClose={() => onClose(false)}
        scrollBody={false}
        type={isMobile ? PopupType.pinBottom : PopupType.center}
        width={isMobile ? '100%' : '400px'}
        height={isMobile ? '561px' : 'auto'}
        closeWhenClickOutside={false}
        headerConfig={{
          title: 'Bổ sung thông tin Email'
        }}
        body={
          <form
            onSubmit={handleSubmit(onSubmit)}
            autoComplete="off"
            id={FormId}
          >
            <div className="flex flex-col w-full min-h-[236px] p-4 gap-[16.25px] lg:px-5 lg:py-[16.25px]">
              {step === INPUT_STEP.email ? (
                <>
                  <p className="text-sm">
                    Bạn cần bổ sung thông tin email để có thể tiếp tục đăng tin
                    miễn phí.
                  </p>
                  <InputEmail
                    item={ItemEmail}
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
                  />
                </>
              ) : (
                <>
                  <div className="flex flex-col w-full">
                    <div className="mb-[15px]">
                      <p className="text-sm">
                        Mã xác thực sẽ được gửi tới địa chỉ email
                      </p>
                      <p className="text-sm">
                        <span className="text-[#084ab9]">
                          {getValue('email')}
                        </span>
                        của bạn vui lòng truy cập email để lấy mã xác thực.
                      </p>
                    </div>
                    <OTPInput
                      onChange={(v: string) => setValue('otp', v)}
                      error={errors?.otp?.message}
                      register={register('otp', {
                        required: 'Bạn chưa nhập mã xác thực OTP.',
                        validate: value =>
                          value.length == 6 ||
                          'Mã xác thực OTP phải đủ 6 chữ số.'
                      })}
                      className=""
                      value=""
                    />
                    <div className="w-full mt-2">
                      <OTPCountdown>
                        <p>Không nhận được mã?&nbsp;</p>
                        {counter > 0 ? (
                          <span>Gửi lại ({counter})</span>
                        ) : (
                          <button type="button" onClick={handleSendOtp}>
                            Gửi lại mã
                          </button>
                        )}
                      </OTPCountdown>
                    </div>
                  </div>
                </>
              )}
            </div>
          </form>
        }
        footer={
          <div className="flex gap-4 w-full">
            <Button variant={'outlineGreen'} onClick={() => onClose(false)}>
              Thoát
            </Button>
            <Button
              form={FormId}
              type="submit"
              variant={'solidGreen'}
              disabled={isDisable}
            >
              Tiếp tục
            </Button>
          </div>
        }
        footerStyle={{ border: 'none', padding: '16px' }}
      />
    </>
  );
};

export default ConfirmEmail;
