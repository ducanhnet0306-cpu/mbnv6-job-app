import { useEffect, useState } from 'react';
import { createJobseekerConfig } from './data';
import {
  Content,
  Divider,
  RequiredTip,
  StepButtonWrapper,
  StepContent,
  StepContentWrapper,
  StepWrapper
} from './style';
import {
  InputArea,
  InputEmail,
  InputItem,
  InputLocation,
  InputOption,
  InputPhone,
  InputRadio,
  InputRange,
  InputText,
  OptionApi
} from '../common/recruit';
import { Constant } from '@/resources';
import { ModalOptionRecruit } from '../job-apply/sub-modal/option-recruit';
import { Button, ButtonVariant } from '../common/form';
import {
  AddEmailModal,
  AddPhoneModal
} from '../job-apply/sub-modal/validate-candidate';
import { useAppContext } from '@/context';
import { useForm } from 'react-hook-form';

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
    } else if (item.input_type === Constant.input_type.option_api) {
      if (item.dataSources.from === 'job_config') {
        const options = jobConfig[item.dataSources.name] || [];
        let value = options.find(ele => ele.id == valueForm);
        setInputValue(value?.name || '');
      }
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
          item: (
            <InputItem
              {...props}
              valueForm={valueForm}
              inputValue={inputValue}
              setInputValue={setInputValue}
            />
          ),
          textarea: (
            <InputArea
              {...props}
              inputValue={inputValue}
              setInputValue={setInputValue}
            />
          ),
          phone: <InputPhone {...props} valueForm={valueForm} />,
          email: <InputEmail {...props} valueForm={valueForm} />,
          option_api: <OptionApi {...props} inputValue={inputValue} />,
          range: <InputRange {...item} control={props.control} />,
          radio: <InputRadio {...item} control={props.control} />,
          location: (
            <InputLocation
              {...props}
              valueForm={valueForm}
              inputValue={inputValue}
            />
          )
        }[item.input_type]
      }
    </>
  );
};

const formId = 'create-jobseeker';
const CreateJobseekerStep = ({ jobConfig }) => {
  const {
    state: {
      user: { self }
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

  const [step, setStep] = useState(2);
  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  const [openAddPhone, setOpenAddPhone] = useState(false);
  const [openAddEmail, setOpenAddEmail] = useState(false);
  const [isCandidate, setIsCandidate] = useState(false);
  // Thông tin field bị ẩn, option bị ẩn. { key: [id array] }.
  const [hiddenFields, setHiddenFields] = useState({});

  console.log('watch :>> ', watch());
  const has_experience = watch('has_experience');

  useEffect(() => {
    if (has_experience === 'true') {
      const noExperienceId = 601;
      setHiddenFields({ ...hiddenFields, experience: [noExperienceId] });
    } else {
      setHiddenFields({ ...hiddenFields, experience: [] });
    }
  }, [has_experience]);

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

  const openValidate = item => {
    setItemActive(item);
    if (item.name === 'phone') {
      setOpenAddPhone(true);
    } else if (item.name === 'email') {
      setOpenAddEmail(true);
    }
  };

  const onSubmit = data => {
    console.log('data :>> ', data);
  };

  const onNext = () => {
    if (step < createJobseekerConfig.length - 1) {
      setStep(step + 1);
    }
  };

  const onValidateAndNext = async () => {
    const isValid = await trigger();
    if (isValid) {
      onNext();
    }
  };

  const stepConfig = createJobseekerConfig[step];
  const showNext =
    step < createJobseekerConfig.length - 1 && stepConfig.showNextButton;
  const showSubmit = step === createJobseekerConfig.length - 1;

  return (
    <StepWrapper>
      <StepContentWrapper>
        <StepContent>
          <h3 className="step-title">Tạo hồ sơ</h3>
          <Divider />
          <p className="step-tip">{stepConfig.tip}</p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            autoComplete="off"
            id={formId}
          >
            {stepConfig.inputs.map(input => (
              <Content key={input.id}>
                <h3 className="label">{input.label}</h3>
                {input.tip && <p className="tip">{input.tip}</p>}

                {input.items.map(item => (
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
                  />
                ))}
              </Content>
            ))}
          </form>

          {stepConfig.showRequiredTip && (
            <RequiredTip>
              <span className="mark">*</span>
              <span className="title">Thông tin bắt buộc</span>
            </RequiredTip>
          )}
        </StepContent>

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

          {stepConfig.showIgnoreButton && (
            <Button onClick={onNext} variant={ButtonVariant.ghost}>
              Bỏ qua, tôi sẽ làm sau
            </Button>
          )}
        </StepButtonWrapper>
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
          setDataAddPassword={() => void 0}
          setIsCandidate={setIsCandidate}
          self={self}
          dispatch={dispatch}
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
    </StepWrapper>
  );
};

export default CreateJobseekerStep;
