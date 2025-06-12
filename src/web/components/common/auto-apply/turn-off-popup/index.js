import { useEffect, useState } from 'react';
import Popup, { PopupType } from '../../popup';
import { useAppContext } from '@/context';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';
import { Button, ButtonVariant } from '../../form';
import { InputPlaceholder, InputTextSub } from '../../recruit/style';
import { jobseekerServices } from '@/services';
import { userAction } from '@/context/actions/user-action';
import { toast } from 'react-toastify';

const DATA_REASON = [
  { id: 1, name: 'Đã tìm được việc' },
  { id: 2, name: 'Quá nhiều thông báo' },
  { id: 3, name: 'Ứng tuyển không đúng công việc' },
  { id: 4, name: 'Lý do khác' }
];

const otherReasonId = 4;

const BodyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
`;

const Title = styled.div`
  font-size: 14px;
  line-height: 20px;
  color: #000000;
`;

const Content = styled(BodyWrapper)`
  padding: 0px;
`;

const ContentItemWrapper = styled(BodyWrapper)`
  padding: 0px;
`;

const ContentItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  width: 100%;
  cursor: pointer;

  > span {
    font-size: 14px;
    line-height: 20px;
    color: #001018;
  }
`;

const ButtonWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
`;

const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const StyledInput = styled.div`
  width: 100%;
  cursor: pointer;
  height: ${props => (props.isArea ? '120px' : '51px')};
  border: 1px solid #dadcdf;
  border-radius: 4px;
  position: relative;
  background: #fff;
  transition: all 0.2s;
  position: relative;

  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    opacity: 1 !important;
  }

  > input.hidden-input {
    position: absolute;
    bottom: 0;
    left: 0;
    opacity: 0;
    pointer-events: none;
    width: 100%;
  }

  &.disable {
    cursor: not-allowed;
    border: 1px solid rgba(0, 0, 0, 0.05);
    background: #f4f3f6;
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }

  ${props => (props.focused ? 'border-color: #52ABF4;' : '')}
  ${props => (props.error ? 'border-color: #C8152B;' : '')}
`;

const TextAreaWrapper = styled(StyledInput)`
  textarea {
    padding: 14px 0px 0px 16px;
    display: block;
    min-width: 0px;
    width: 100%;
    border: 0px;
    background: transparent;
    font-family: Arial;
    resize: none;
    font-size: 14px;
    color: #000;
    font-weight: 400;
    line-height: 150%;
    margin-top: 8px;
  }
`;

const TurnOffPopup = ({ onClose, jobseeker, sourceCode = '' }) => {
  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    clearErrors,
    formState: { errors }
  } = useForm({
    mode: 'onBlur',
    defaultValues: { reason: [], other_reason: '' }
  });

  const [focused, setFocused] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (watch('reason').length > 0) {
      clearErrors('reason');
    }
    if (!watch('reason').includes(otherReasonId)) {
      clearErrors('other_reason');
    }
  }, [watch('reason')]);

  const onFocus = () => setFocused(true);
  const onBlur = () => setFocused(false);

  const onSubmit = async data => {
    setLoading(true);
    const newStringReason = data.reason
      .map(id => {
        const item = DATA_REASON.find(v => v.id === id);
        return item.id == otherReasonId ? data.other_reason : item.name;
      })
      .filter(name => name !== '')
      .join(', ');

    // Gọi api ứng tuyển tự động
    const res = await jobseekerServices.autoApply({
      apply_auto: false,
      email: jobseeker?.email,
      off_reason: newStringReason,
      source_code: sourceCode
    });

    if (res.success) {
      await reloadJobseeker();
      toast.success('Tắt tính năng tự động ứng tuyển thành công');
      onClose();
    } else {
      toast.error(res?.error?.message);
    }
    setLoading(false);
  };

  const reloadJobseeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: { ...resp.data } }
      });
    }
  };

  const onSelect = item => {
    if (!loading) {
      let newValue = [];
      if (watch('reason').includes(item.id)) {
        newValue = watch('reason').filter(i => i !== item.id);
      } else {
        newValue = [...watch('reason'), item.id];
      }
      setValue('reason', newValue);
    }
  };

  const isActive = id => {
    return watch('reason').includes(id) ? true : false;
  };

  const validationsReason = (
    message = 'Bạn cần chọn lý do tắt tính năng trước.'
  ) => ({
    required: message
  });
  const validationsOtherReason = () => ({
    required: 'Bạn cần nhập lý do.'
  });

  const onChangeArea = e => {
    if (e.target.value.length <= 2000) {
      setValue('other_reason', e.target.value);
    }
  };

  return (
    <Popup
      open
      width="400px"
      height={!isMobile ? '610px' : null}
      onClose={!loading ? onClose : () => {}}
      closeWhenClickOutside={false}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      pinMarginTop="66px"
      headerConfig={{ title: 'Tắt tính năng' }}
      body={
        <BodyWrapper>
          <Title>
            Vui lòng chọn lý do tắt tính năng để chúng tôi có cơ hội phục vụ bạn
            tốt hơn:
          </Title>
          <form
            id="turn-off-form"
            onSubmit={handleSubmit(onSubmit)}
            autoComplete="off"
          >
            <Content {...register('reason', { ...validationsReason() })}>
              {DATA_REASON.map(item => (
                <ContentItemWrapper key={item.id}>
                  <ContentItem onClick={() => onSelect(item)}>
                    {isActive(item.id) ? (
                      <img
                        src="/icons/checkbox-icon-active.svg"
                        alt=""
                        width={24}
                        height={24}
                      />
                    ) : (
                      <img
                        src="/icons/checkbox-icon.svg"
                        alt=""
                        width={24}
                        height={24}
                      />
                    )}

                    <span>{item.name}</span>
                  </ContentItem>

                  {isActive(item.id) && item.id == otherReasonId && (
                    <>
                      <InputWrapper
                        {...register('other_reason', {
                          ...validationsOtherReason(true, 2000)
                        })}
                      >
                        <TextAreaWrapper isArea={true}>
                          <InputPlaceholder
                            isShow={focused || watch('other_reason').length > 0}
                          >
                            Bạn cần nhập lý do tắt tính năng <span>*</span>
                          </InputPlaceholder>

                          <InputTextSub
                            error={!!errors['other_reason']}
                            focused={focused}
                          >
                            {watch('other_reason').length}/2000
                          </InputTextSub>

                          <textarea
                            className="mb-scroll-y"
                            maxLength={2000}
                            onFocus={onFocus}
                            onBlur={onBlur}
                            aria-invalid={!!errors['other_reason']}
                            rows={4}
                            onChange={e => onChangeArea(e)}
                            value={watch('other_reason')}
                          />
                        </TextAreaWrapper>
                      </InputWrapper>
                    </>
                  )}
                </ContentItemWrapper>
              ))}
            </Content>

            {errors['other_reason'] && (
              <ErrorSpan>{errors['other_reason'].message}</ErrorSpan>
            )}

            {errors['reason'] && (
              <ErrorSpan>{errors['reason'].message}</ErrorSpan>
            )}
          </form>
        </BodyWrapper>
      }
      footer={
        <ButtonWrapper>
          <Button
            variant={ButtonVariant.outline}
            onClick={onClose}
            disabled={loading}
          >
            Bỏ qua
          </Button>
          <Button
            variant={ButtonVariant.solidBlue}
            type="submit"
            form="turn-off-form"
            disabled={loading}
          >
            Xác nhận
          </Button>
        </ButtonWrapper>
      }
    />
  );
};

export default TurnOffPopup;
