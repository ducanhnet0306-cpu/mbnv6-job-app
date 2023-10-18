import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Button, ButtonVariant } from '@/components/common/form';
import { useForm } from 'react-hook-form';
import { device } from '@/styles/break-points';
import { jobseekerServices } from '@/services';
import { toast } from 'react-toastify';
import { editInfoConfig } from './data';
import { ModalOptionRecruit } from '@/components/job-apply/sub-modal/option-recruit';
import {
  InputArea,
  InputDisable,
  InputItem,
  InputLocation,
  InputOption,
  InputRadio,
  InputRange,
  InputText,
  InputValidate,
  OptionApi
} from '../../recruit';
import { Constant } from '@/resources';
import Modal from '../../modal';
import {
  AddEmailModal,
  AddPhoneModal
} from '@/components/job-apply/sub-modal/validate-candidate';

const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

const ModalHeader = styled.div`
  display: flex;
  padding: 16px;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  p {
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
    color: #212325;
  }
  ${device.down.lg`
    padding: 16px 4px;
  `}
  border-bottom: 1px solid var(--cement-lighter);
`;

const ModalContent = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  pointer-events: auto;
  background-color: rgb(255, 255, 255);
  background-clip: padding-box;
  outline: 0px;
  border-radius: 16px;
`;

const ModalInputWrapper = styled.div`
  padding: 24px 16px;
  position: relative;

  ${device.down.lg`
    padding: 16px 12px;
    margin-bottom: 74px;
  `}
`;

const ModalFooter = styled.div`
  position: sticky;
  bottom: 0;
  background-color: #ffffff;
  z-index: 999;
  border-top: solid 1px #ebebf0;

  ${device.up.lg`
    padding: 12px 16px 24px 16px;
    border-bottom-left-radius: 24px;
    border-bottom-right-radius: 24px;
  `}
  ${device.down.lg`
    width: 100%;
    position: fixed;
    padding: 8px 8px 24px 8px;
  `}
`;

const BlockDetail = styled.div`
  > h3.label {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #043c9a;
    margin-bottom: 16px;
  }

  > p.tip {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #212325;
    margin-bottom: 16px;
  }
`;

const InputRender = props => {
  const { item, jobConfig, getValues } = props;

  const valueForm = getValues(item.name);
  const [inputValue, setInputValue] = useState('');

  //** Effects */
  useEffect(() => {
    if (valueForm) {
      getValue(valueForm);
    }
  }, [valueForm]);

  //** Functions */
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
          disable: <InputDisable {...props} />,
          textarea: (
            <InputArea
              {...props}
              inputValue={inputValue}
              setInputValue={setInputValue}
            />
          ),
          validate: <InputValidate {...props} valueForm={valueForm} />,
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

export const EditInfoModal = ({
  onClose,
  jobConfig,
  jobseeker,
  self,
  dispatch
}) => {
  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openAddPhone, setOpenAddPhone] = useState(false);
  const [openAddEmail, setOpenAddEmail] = useState(false);

  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    register,
    control,
    formState: { errors }
  } = useForm({ mode: 'onBlur', defaultValues: { ...jobseeker } });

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

  const onSaveAndApply = async data => {
    setLoading(true);
    const resp = await jobseekerServices.edit(data);
    setLoading(false);
    if (resp.success) {
      toast.success(resp.data.message);
      onClose();
    } else {
      toast.error(resp.error.message);
    }
  };

  return (
    <>
      <Modal
        isActive
        setActive={onClose}
        mobileFull
        cssBody={`
          max-width: 522px;
        `}
        closeWhenClickOutside={false}
        renderContent={() => (
          <ModalContent>
            <ModalHeader>
              <span />
              <p>Chỉnh sửa hồ sơ</p>
              <CloseIcon onClick={onClose} />
            </ModalHeader>

            <ModalInputWrapper className="mb-scroll-y">
              <form
                onSubmit={handleSubmit(onSaveAndApply)}
                autoComplete="off"
                id="edit-info"
              >
                {editInfoConfig.map(ele => (
                  <BlockDetail key={ele.id}>
                    <h3 className="label">{ele.label}</h3>

                    {ele.tip && <p className="tip">{ele.tip}</p>}

                    {ele.items.map(item => (
                      <InputRender
                        key={item.id}
                        item={item}
                        errors={errors}
                        setValue={setValue}
                        getValues={getValues}
                        clearErrors={clearErrors}
                        register={register}
                        openOptions={openOptions}
                        openValidate={openValidate}
                        jobConfig={jobConfig}
                        control={control}
                      />
                    ))}
                  </BlockDetail>
                ))}
              </form>
            </ModalInputWrapper>

            <ModalFooter>
              <Button
                type="submit"
                form="edit-info"
                variant={ButtonVariant.solidBlue}
                spinner={loading}
              >
                Lưu chỉnh sửa
              </Button>
            </ModalFooter>
          </ModalContent>
        )}
      />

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
          setUserExisted={() => void 0}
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
    </>
  );
};
