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
  LocationModal,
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
import Modal from '../../modal';
import {
  AddEmailModal,
  AddPhoneModal
} from '@/components/job-apply/sub-modal/validate-candidate';
import { bodyOverflow } from '@/utils/common';
import Popup, { PopupType } from '../../popup';
import InputNumber from '../../recruit/input-number';
import { Constant } from '@/resources';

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
  padding: 16px 12px;
  position: relative;

  form {
    display: flex;
    flex-direction: column;
    gap: 32px;
  }
`;

const ModalFooter = styled.div`
  position: sticky;
  bottom: 0;
  background-color: #ffffff;
  z-index: 998;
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
  display: flex;
  flex-direction: column;
  gap: 16px;

  > h3.label {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #043c9a;
  }

  > p.tip {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #212325;
  }
`;

const GroupWrapper = styled.div`
  h3.label {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000;
    margin-bottom: 8px;
  }
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InputGroup = props => {
  const { item, getValues } = props;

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

  return (
    <GroupWrapper>
      <h3 className="label">{item.label}</h3>
      <Stack>
        {item.items.map(item => (
          <InputRender key={item.id} {...props} item={item} />
        ))}
      </Stack>
    </GroupWrapper>
  );
};

const InputRender = props => {
  const { item, getValues } = props;

  const valueForm = getValues(item.name);

  return (
    <>
      {
        {
          text: <InputText {...props} />,
          option: <InputOption {...props} />,
          item: <InputItem {...props} />,
          disable: <InputDisable {...props} />,
          textarea: <InputArea {...props} />,
          validate: <InputValidate {...props} valueForm={valueForm} />,
          option_api: <OptionApi {...props} />,
          range: <InputRange {...props} {...item} control={props.control} />,
          radio: <InputRadio {...props} {...item} />,
          location: <InputLocation {...props} />,
          group: <InputGroup {...props} />,
          number: <InputNumber {...props} />
        }[item.input_type]
      }
    </>
  );
};

export const EditInfoModal = ({
  onClose,
  onCloseAndReload,
  jobConfig,
  jobseeker,
  self,
  dispatch,
  openEdit,
  citiesConfig
}) => {
  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openAddPhone, setOpenAddPhone] = useState(false);
  const [openAddEmail, setOpenAddEmail] = useState(false);
  // Thông tin field bị ẩn, option bị ẩn. { key: [id array] }.
  const [hiddenFields, setHiddenFields] = useState({});
  const [activeNoExperience, setActiveNoExperience] = useState({});
  const [openLocation, setOpenLocation] = useState(false);

  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    register,
    control,
    watch,
    formState: { errors }
  } = useForm({ mode: 'onBlur', defaultValues: { ...jobseeker } });

  const has_experience = watch('has_experience');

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
    if (openEdit) {
      bodyOverflow(true);
    }
  }, [openEdit]);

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

  const onSaveAndApply = async data => {
    setLoading(true);
    const resp = await jobseekerServices.edit(data);
    setLoading(false);
    if (resp.success) {
      dataLayer.push({
        event: 'updated_profile_success'
      });

      toast.success(resp.data.message);
      onCloseAndReload(true);
    } else {
      toast.error(resp.error.message);
    }
  };

  const renderFooter = () => (
    <Button
      type="submit"
      form="edit-info"
      variant={ButtonVariant.solidBlue}
      spinner={loading}
    >
      Lưu chỉnh sửa
    </Button>
  );

  return (
    <>
      <Popup
        open={openEdit}
        onClose={onClose}
        scrollBody
        type={PopupType.mobileFull}
        closeWhenClickOutside={false}
        width="552px"
        headerConfig={{ title: 'Chỉnh sửa hồ sơ' }}
        footer={renderFooter()}
        body={
          <ModalInputWrapper>
            <form
              onSubmit={handleSubmit(onSaveAndApply)}
              autoComplete="off"
              id="edit-info"
            >
              {editInfoConfig.map(ele => (
                <BlockDetail key={ele.id}>
                  <h3 className="label">{ele.label}</h3>

                  {ele.tip && <p className="tip">{ele.tip}</p>}

                  <Stack>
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
                        watch={watch}
                        hiddenFields={hiddenFields}
                        activeNoExperience={activeNoExperience}
                        citiesConfig={citiesConfig}
                        onOpenLocation={onOpenLocation}
                      />
                    ))}
                  </Stack>
                </BlockDetail>
              ))}
            </form>
          </ModalInputWrapper>
        }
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
          control={control}
          maxOption={5}
        />
      )}

      {openLocation && (
        <LocationModal
          citiesConfig={citiesConfig}
          item={itemActive}
          control={control}
          setValue={setValue}
          getValues={getValues}
          onClose={() => setOpenLocation(false)}
          isActive={openLocation}
          isSubModal={true}
        />
      )}

      {/* {openAddPhone && (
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
      )} */}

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
