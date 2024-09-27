import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import React, { useEffect, useState } from 'react';
import {
  ContentModal,
  BlockDescription,
  FeedBackBlock,
  ContentList,
  CheckBox,
  WrapperButton,
  BlockInput
} from '../styled';
import { useAppContext } from '@/context';
import { feedBackData, listInput } from './data';
import { useForm } from 'react-hook-form';
import { Constant } from '@/resources';
import { bodyOverflow } from '@/utils/common';
import {
  InputArea,
  InputEmail,
  InputText
} from '@/components/common/recruit-ai';
import { validationsPhone } from '@/utils/validation';
import { toast } from 'react-toastify';
import PropTypes from 'prop-types';

const Step = {
  feed_back: 'feed_back',
  info: 'info'
};

const feedBackDes = {
  title: 'Tin đăng này có vấn đề gì?',
  description: 'Hãy cho Vieclam biết tin đăng này đăng gặp vấn đề gì?'
};

const fieldNames = {
  feedbacks: 'feedbacks',
  // Họ và tên
  contact_name: 'contact_name',
  // Số điện thoại
  phone: 'phone',
  email: 'email',
  description: 'description'
};

const InputRender = props => {
  const { item } = props;

  return (
    <>
      {
        {
          [Constant.input_type.text]: <InputText {...props} />,
          [Constant.input_type.textarea]: (
            <InputArea {...props} customHeightArea="160" />
          ),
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

const FormReport = 'form-report';

const ModalReportViolation = ({ onClose, open, detail, isChildrenModal }) => {
  const {
    state: {
      common: { isMobile },
      user: { self }
    },
    dispatch
  } = useAppContext();

  const initialValues = {
    [fieldNames.phone]: self?.phone ?? '',
    [fieldNames.contact_name]: self?.user_name ?? '',
    [fieldNames.description]: '',
    [fieldNames.email]: ''
  };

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

  // feedBack step 1
  const [feedBack, setFeedBack] = useState(feedBackData);

  const [values, setValues] = useState([]);
  const [step, setStep] = useState(Step.feed_back);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    bodyOverflow(open);
    return () => bodyOverflow(false);
  }, [open]);

  const setCheckbox = value => {
    let valuesTemp = [...values];
    if (valuesTemp.includes(value.id)) {
      valuesTemp = valuesTemp.filter(item => item !== value.id);
    } else {
      valuesTemp.push(value.id);
    }
    setValues(valuesTemp);
  };

  const onSubmit = async data => {
    if (step === Step.feed_back) {
      setStep(Step.info);
      return;
    } else {
      setLoading(true);
      data = {
        ...data,
        [fieldNames.feedbacks]: values
      };
      const successMessage = `Đã gửi báo lỗi cho mã tin ${detail?.id} thành công`;
      setTimeout(() => {
        toast.success(successMessage);
        onClose();
        setLoading(false);
      }, 1000);
    }
  };

  const checkDisable = () => {
    let disabled = true;

    if (step === Step.feed_back) {
      if (values.length > 0) {
        disabled = false;
      }
    }

    if (step === Step.info) {
      disabled = !checkChange();
    }
    return disabled;
  };

  const onBackStep = () => {
    setStep(Step.feed_back);
  };
  // Kiểm tra giá trị của Step Info đã được thay đổi
  const checkChange = () => {
    const currentValues = watch();
    return JSON.stringify(currentValues) !== JSON.stringify(initialValues);
  };

  const renderBody = () => {
    return (
      <form
        onSubmit={handleSubmit(onSubmit)}
        autoComplete="off"
        id={FormReport}
      >
        <ContentModal>
          {
            {
              [Step.feed_back]: (
                <>
                  <BlockDescription>
                    <div>Mã tin: {detail.id}</div>
                    <div className="description">{detail.title}</div>
                  </BlockDescription>

                  <FeedBackBlock>
                    <BlockDescription>
                      <div>{feedBackDes.title}</div>
                      <div className="description">
                        {feedBackDes.description}
                      </div>
                    </BlockDescription>

                    {feedBack.map(value => {
                      return (
                        <ContentList key={value.id}>
                          <CheckBox
                            type="checkbox"
                            checked={values.includes(value.id)}
                            onChange={() => setCheckbox(value)}
                            name={value.name}
                          />
                          <label onClick={() => setCheckbox(value)}>
                            <span>{value.name}</span>
                          </label>
                        </ContentList>
                      );
                    })}
                  </FeedBackBlock>
                </>
              ),
              [Step.info]: (
                <>
                  {listInput.map(parent => {
                    return (
                      <BlockInput key={parent.id}>
                        {parent?.description && (
                          <div className="description-inputs">
                            {parent.description}
                          </div>
                        )}

                        {parent.item.map((item, index) => {
                          // User đã có Số điện thoại
                          if (item.name === fieldNames.phone) {
                            item = {
                              ...item,
                              disabledWhenHasValue: !!self?.phone
                            };
                          }
                          // User đã có Họ và Tên
                          if (item.name === fieldNames.contact_name) {
                            item = {
                              ...item,
                              disabledWhenHasValue: !!self?.user_name
                            };
                          }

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
                      </BlockInput>
                    );
                  })}
                </>
              )
            }[step]
          }
        </ContentModal>
      </form>
    );
  };

  const renderFooter = () => {
    return (
      <WrapperButton isChildrenModal={isChildrenModal}>
        <Button
          variant={
            checkDisable() ? ButtonVariant.solidGreen : ButtonVariant.solidBlue
          }
          type="submit"
          form={FormReport}
          disabled={checkDisable() || loading}
        >
          {Step.feed_back == step ? ' Tiếp tục ' : 'Gửi báo cáo vi phạm'}
        </Button>
      </WrapperButton>
    );
  };

  return (
    <Popup
      open={open}
      onClose={onClose}
      scrollBody={false}
      type={isMobile ? PopupType.subModal : PopupType.center}
      width="480px"
      isSubModal
      closeWhenClickOutside={false}
      headerConfig={{
        title: 'Báo cáo vi phạm',
        hasBack: Step.info === step ?? false,
        onBack: onBackStep
      }}
      body={renderBody()}
      footer={renderFooter()}
      footerStyle={{ padding: '12px 12px 16px' }}
    />
  );
};

ModalReportViolation.propTypes = {
  isChildrenModal: PropTypes.bool
};

ModalReportViolation.defaultProps = {
  defaultProps: false
};
export default ModalReportViolation;
