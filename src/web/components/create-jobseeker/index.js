import { Fragment, useEffect, useRef, useState } from 'react';
import { createJobseekerConfig } from './data';
import {
  Content,
  DividerUpload,
  GroupWrapper,
  ProcessBarWrapper,
  LabelGroup,
  RequiredTip,
  StepButtonWrapper,
  StepContent,
  StepContentWrapper,
  StepUploadButtonWrapper,
  StepWrapper,
  SuccessWrapper,
  ButtonAdd,
  LineHRDot
} from './style';
import {
  InputArea,
  InputDate,
  InputEmail,
  InputItem,
  InputLocation,
  InputOption,
  InputPhone,
  InputRadio,
  InputRange,
  InputText,
  LocationModal,
  OptionApi
} from '../common/recruit';
import { Constant, Resources } from '@/resources';
import { ModalOptionRecruit } from '../job-apply/sub-modal/option-recruit';
import { Button, ButtonVariant } from '../common/form';
import {
  AddEmailModal,
  AddPhoneModal
} from '../job-apply/sub-modal/validate-candidate';
import { useAppContext } from '@/context';
import { useFieldArray, useForm } from 'react-hook-form';
import { UploadWithRHF } from '../common';
import { jobseekerServices } from '@/services';
import { useCountdown } from '@/hooks/useCountdown';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import { storage } from '@/browser/storage';
import { ConfirmEditInfoModal } from './modal/confirm-edit-info';
import { CloseIcon, ModalHeader } from '../job-apply/style';
import { BackIcon } from '../common/popup/style';
import InputNumber from '../common/recruit/input-number';
import styled from 'styled-components';

const UploadStep = ({ watch, setValue, input, onNext }) => {
  const uploadInput = input.items[0];
  const avatar = watch(uploadInput.name, '');

  const ref = useRef();

  const onIgnore = () => {
    setValue(uploadInput.name, '');
    onNext();
  };

  return (
    <>
      <Content>
        <h3 className="label">{input.label}</h3>
        <p className="tip-upload">{input.tip}</p>

        <UploadWithRHF
          setValue={setValue}
          name={uploadInput.name}
          maxFile={1}
          ref={ref}
        />
      </Content>

      <DividerUpload />

      <StepUploadButtonWrapper>
        {avatar ? (
          <Button onClick={onNext} variant={ButtonVariant.solidBlue}>
            Tiếp tục
          </Button>
        ) : (
          <Button
            onClick={() => ref.current?.click()}
            variant={ButtonVariant.solidBlue}
          >
            Thêm ảnh đại diện
          </Button>
        )}

        <Button onClick={onIgnore} variant={ButtonVariant.ghost}>
          Bỏ qua, tôi sẽ làm sau
        </Button>
      </StepUploadButtonWrapper>
    </>
  );
};

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InputGroup = props => {
  const { item, getValues } = props;

  const { fields, append } = useFieldArray({
    control: props.control,
    name: item.name
  });

  useEffect(() => {
    append({
      company_name: '',
      position: '',
      start_date: '',
      end_date: '',
      description: ''
    });
  }, []);

  const checkRenderCondition = () => {
    let isRender = false;
    const { field, value } = item.render_condition;
    const values = getValues();
    if (values[field] === value) {
      isRender = true;
    }
    return isRender;
  };

  if (item.render_condition && !checkRenderCondition()) {
    return null;
  }

  const handleAdd = () => {
    append({
      company_name: '',
      position: '',
      start_date: '',
      end_date: '',
      description: ''
    });
  };

  const getInputItem = (item, index, input) => {
    const result = JSON.parse(JSON.stringify(input));
    if (input.input_type === 'date_range') {
      result.start_date.name = `${item.name}.${index}.${input.start_date.name}`;
      result.end_date.name = `${item.name}.${index}.${input.end_date.name}`;
    } else {
      result.name = `${item.name}.${index}.${input.name}`;
    }

    return result;
  };

  return (
    <div>
      <LabelGroup>
        <h3 className="label">{item.label}</h3>

        <ButtonAdd onClick={handleAdd}>
          <img src="/icons/plus-blue.svg" />
          <span className="label">Thêm</span>
        </ButtonAdd>
      </LabelGroup>

      {fields.map((field, index) => (
        <Fragment key={field.id}>
          <Stack>
            {item.items.map(input => (
              <InputRender
                key={input.id}
                item={getInputItem(item, index, input)}
                errors={props.errors}
                setValue={props.setValue}
                getValues={getValues}
                clearErrors={props.clearErrors}
                register={props.register}
                openOptions={props.openOptions}
                control={props.control}
                jobConfig={props.jobConfig}
                hiddenFields={props.hiddenFields}
              />
            ))}
          </Stack>

          {index + 1 != fields.length && <LineHRDot />}
        </Fragment>
      ))}
    </div>
  );
};

const InputRender = props => {
  const { item, jobConfig, getValues } = props;

  const valueForm = getValues(item.name);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (valueForm) {
      getValue(valueForm);
    }
  }, [valueForm]);

  const getValue = data => {
    if (
      item.input_type == Constant.input_type.option ||
      item.input_type == Constant.input_type.select
    ) {
      let valueFind;
      if (item.name == Constant.input_name.birth_year) {
        valueFind = item.options.find(ele => ele.id == data);
      } else {
        valueFind = jobConfig[item.name]?.find(ele => ele.id == data);
      }
      setInputValue(valueFind && valueFind.name);
    } else if (item.input_type === 'group') {
    } else {
      setInputValue(data);
    }
  };

  return (
    <>
      {
        {
          text: (
            <InputText
              {...props}
              inputValue={inputValue}
              setInputValue={setInputValue}
            />
          ),
          option: (
            <InputOption
              {...props}
              inputValue={inputValue}
              setInputValue={setInputValue}
              valueForm={valueForm}
            />
          ),
          item: <InputItem {...props} />,
          textarea: (
            <InputArea
              {...props}
              inputValue={inputValue}
              setInputValue={setInputValue}
            />
          ),
          phone: <InputPhone {...props} valueForm={valueForm} />,
          email: <InputEmail {...props} valueForm={valueForm} />,
          option_api: <OptionApi {...props} />,
          range: <InputRange {...props} {...item} control={props.control} />,
          radio: <InputRadio {...item} {...props} />,
          location: (
            <InputLocation
              {...props}
              valueForm={valueForm}
              inputValue={inputValue}
            />
          ),
          group: <InputGroup {...props} />,
          number: <InputNumber {...props} />,
          date_range: <InputDate {...props} {...item} control={props.control} />
        }[item.input_type]
      }
    </>
  );
};

const formId = 'create-jobseeker';
const STEP = {
  INFORMATION: 0,
  JOB: 1,
  EXPERIENCE: 2,
  IMAGE: 3,
  CONTACT: 4
};
const STEP_COUNT = Object.keys(STEP).length;

const CreateJobseekerStep = ({ jobConfig, citiesConfig }) => {
  const router = useRouter();
  const {
    state: {
      user: { self },
      common: { isMobile }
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
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  const [step, setStep] = useState(0);
  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  const [openAddPhone, setOpenAddPhone] = useState(false);
  const [openAddEmail, setOpenAddEmail] = useState(false);
  // Thông tin field bị ẩn, option bị ẩn. { key: [id array] }.
  const [hiddenFields, setHiddenFields] = useState({});
  const [addSuccess, setAddSuccess] = useState(false);
  const { counter, resetCounter } = useCountdown(3);
  const [jobseeker, setJobseeker] = useState(null);
  const [openConfirmEditInfo, setOpenConfirmEditInfo] = useState(false);
  const [activeNoExperience, setActiveNoExperience] = useState({});
  const [openLocation, setOpenLocation] = useState(false);

  const has_experience = watch('has_experience');
  const experience = watch('experience');

  useEffect(() => {
    if (has_experience?.toString() === 'true') {
      setHiddenFields({
        ...hiddenFields,
        experience: [Constant.syscodes.noExperienceId]
      });
    } else if (has_experience?.toString() === 'false') {
      const experiences = jobConfig.experience;
      setHiddenFields({
        ...hiddenFields,
        experience: experiences
          .filter(e => e.id !== Constant.syscodes.noExperienceId)
          .map(e => e.id)
      });
    } else {
      setHiddenFields({ ...hiddenFields, experience: [] });
    }
  }, [has_experience, jobConfig]);

  useEffect(() => {
    if (experience) {
      if (experience === Constant.syscodes.noExperienceId) {
        setValue('has_experience', false);
      } else {
        setValue('has_experience', true);
      }
    }
  }, [experience]);

  useEffect(() => {
    if (has_experience?.toString() === 'false') {
      setActiveNoExperience({
        experience: Constant.syscodes.noExperienceId
      });
    } else {
      setActiveNoExperience({
        experience: ''
      });
    }
  }, [has_experience]);

  useEffect(() => {
    if (self) {
      getJobseeker();
    }
  }, [self]);

  const getJobseeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      setJobseeker(resp.data);
      setOpenConfirmEditInfo(true);
    }
  };

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

  const onOpenLocation = item => {
    setItemActive(item);
    setOpenLocation(true);
  };

  const openValidate = item => {
    setItemActive(item);
    if (item.name === 'phone') {
      setOpenAddPhone(true);
    } else if (item.name === 'email') {
      setOpenAddEmail(true);
    }
  };

  const onSubmit = async data => {
    const isAdd = !!jobseeker;
    let resp = null;
    if (isAdd) {
      const body = { ...jobseeker, ...data };
      resp = await jobseekerServices.edit(body);
    } else {
      resp = await jobseekerServices.add(data);
    }

    if (resp.success) {
      dataLayer.push({
        event: 'create_profile_success'
      });

      setAddSuccess(true);
      resetCounter(3);

      if (isAdd) {
        toast.success('Cập nhật hồ hơ thành công');
      }
    } else {
      toast.error(resp.error.message);
    }
  };

  const onNext = () => {
    if (step < createJobseekerConfig.length - 1) {
      setStep(step + 1);
    }
  };

  const onBack = () => {
    if (step > STEP.INFORMATION) {
      setStep(step - 1);
    }
  };

  const onValidateAndNext = async () => {
    const isValid = await trigger();
    if (isValid) {
      onNext();
    }
  };

  const onSetDataAddPassword = data => {
    storage.setCache(Constant.storageKey.data_reset_password, data);
  };

  const onApplyNewInfo = () => {
    setOpenConfirmEditInfo(false);
  };

  const onKeepOldInfo = () => {
    redirectJobseeker();
  };

  const redirectJobseeker = () => {
    router.replace(Resources.pages.jobseeker);
  };

  if (addSuccess && counter === 0) {
    redirectJobseeker();
  }

  if (addSuccess) {
    return (
      <StepWrapper>
        <StepContentWrapper>
          <SuccessWrapper>
            <h3 className="toast">Thành công</h3>
            <p className="desc">
              Chúc mừng bạn đã tạo hồ sơ thành công, Chúng tôi đang tìm kiếm các
              công việc phù hợp với bạn
            </p>

            <div className="count-down">
              Đang đến trang quản lý hồ sơ trong{' '}
              <span className="time">{counter}s</span>
            </div>

            <div className="img">
              <img
                alt="success"
                src="/images/create-jobseeker-success.png"
                width={240}
                height={240}
              />
            </div>
          </SuccessWrapper>
        </StepContentWrapper>
      </StepWrapper>
    );
  }

  const stepConfig = createJobseekerConfig[step];

  const showNext =
    step < createJobseekerConfig.length - 1 && stepConfig.showNextButton;
  const showSubmit = step === createJobseekerConfig.length - 1;

  const isUpload = stepConfig.type === 'upload';

  const renderProcess = () => {
    const result = [];

    for (let i = 0; i < STEP_COUNT; i++) {
      const className = 'step-item' + (i <= step ? ' active' : '');
      result.push(<span key={i} className={className} />);
    }

    return result;
  };

  console.log('watch: ', watch());

  return (
    <StepWrapper>
      <StepContentWrapper>
        <ModalHeader>
          {step > STEP.INFORMATION && <BackIcon onClick={onBack} />}
          <h6>Tạo hồ sơ</h6>
          {isMobile ? <CloseIcon onClick={() => router.back()} /> : <div></div>}
        </ModalHeader>

        <StepContent>
          <ProcessBarWrapper>
            <div className="step-name">
              <span>Bước {step + 1}</span>
            </div>

            <div className="steps">{renderProcess()}</div>
          </ProcessBarWrapper>

          {stepConfig.tip && <p className="step-tip">{stepConfig.tip}</p>}

          <form
            onSubmit={handleSubmit(onSubmit)}
            autoComplete="off"
            id={formId}
          >
            {isUpload ? (
              <UploadStep
                watch={watch}
                setValue={setValue}
                input={stepConfig.input}
                onNext={onNext}
              />
            ) : (
              <Content>
                <h3 className="label">{stepConfig.input.label}</h3>
                {stepConfig.input.tip && (
                  <p className="tip">{stepConfig.input.tip}</p>
                )}

                <Stack>
                  {stepConfig.input.items.map(item => (
                    <InputRender
                      key={item.id}
                      item={item}
                      errors={errors}
                      setValue={setValue}
                      getValues={getValues}
                      clearErrors={clearErrors}
                      register={register}
                      openOptions={openOptions}
                      control={control}
                      jobConfig={jobConfig}
                      openValidate={openValidate}
                      hiddenFields={hiddenFields}
                      activeNoExperience={activeNoExperience}
                      citiesConfig={citiesConfig}
                      onOpenLocation={onOpenLocation}
                    />
                  ))}
                </Stack>
              </Content>
            )}
          </form>

          {stepConfig.showRequiredTip && (
            <RequiredTip>
              <span className="mark">*</span>
              <span className="title">Thông tin bắt buộc</span>
            </RequiredTip>
          )}
        </StepContent>

        {!isUpload && (
          <StepButtonWrapper>
            {showNext && (
              <Button
                onClick={onValidateAndNext}
                variant={ButtonVariant.solidBlue}
              >
                Tiếp tục
              </Button>
            )}

            {showSubmit && (
              <Button
                type="submit"
                variant={ButtonVariant.solidBlue}
                form={formId}
              >
                Tạo hồ sơ
              </Button>
            )}
          </StepButtonWrapper>
        )}
      </StepContentWrapper>

      {activeOption && (
        <ModalOptionRecruit
          active={activeOption}
          setActive={setActiveOption}
          jobConfig={jobConfig}
          setValue={setValue}
          getValues={getValues}
          clearErrors={clearErrors}
          itemActive={itemActive}
          maxOption={5}
        />
      )}

      {openLocation && (
        <LocationModal
          citiesConfig={citiesConfig}
          setOpenCity={setOpenLocation}
          item={itemActive}
          control={control}
          setValue={setValue}
          getValues={getValues}
          onClose={() => setOpenLocation(false)}
          isActive={openLocation}
        />
      )}

      {openAddPhone && (
        <AddPhoneModal
          active={openAddPhone}
          setActive={setOpenAddPhone}
          jobConfig={jobConfig}
          item={itemActive}
          setValueForm={setValue}
          clearErrorsForm={clearErrors}
          setDataAddPassword={onSetDataAddPassword}
          self={self}
          dispatch={dispatch}
          successToast="Thêm số điện thoại thành công"
        />
      )}

      {openAddEmail && (
        <AddEmailModal
          active={openAddEmail}
          setActive={setOpenAddEmail}
          jobConfig={jobConfig}
          item={itemActive}
          setValueForm={setValue}
          clearErrorsForm={clearErrors}
          valueForm={getValues('email')}
        />
      )}

      {openConfirmEditInfo && (
        <ConfirmEditInfoModal
          jobseeker={jobseeker}
          onClose={() => setOpenConfirmEditInfo(false)}
          onApplyNewInfo={onApplyNewInfo}
          onKeepOldInfo={onKeepOldInfo}
        />
      )}
    </StepWrapper>
  );
};

export default CreateJobseekerStep;
