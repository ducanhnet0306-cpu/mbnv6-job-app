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
    height: calc(100vh - 220px);
  `}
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

const GroupWrapper = styled.div`
  h3.label {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000;
    margin-bottom: 8px;
  }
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
      {item.items.map(item => (
        <InputRender key={item.id} {...props} item={item} />
      ))}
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
          group: <InputGroup {...props} />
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
      const noExperienceId = 601;
      setHiddenFields({ ...hiddenFields, experience: [noExperienceId] });
    } else {
      setHiddenFields({ ...hiddenFields, experience: [] });
    }
  }, [has_experience]);

  useEffect(() => {
    if (has_experience?.toString() === 'false') {
      const noExperienceId = 601;
      setActiveNoExperience({
        experience: noExperienceId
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

  return (
    <>
      <Modal
        isActive={openEdit}
        isActiveSubModal={activeOption}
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
                        watch={watch}
                        hiddenFields={hiddenFields}
                        activeNoExperience={activeNoExperience}
                        citiesConfig={citiesConfig}
                        onOpenLocation={onOpenLocation}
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
          control={control}
          maxOption={5}
        />
      )}

      {openLocation && (
        <Modal
          isActive={openLocation}
          isActiveSubModal={openLocation}
          setActive={setOpenLocation}
          mobileFull
          cssBody={`
          ${device.up.sm`
            max-width: 490px;
          `}
        `}
          closeWhenClickOutside={false}
          alignCenter={true}
          renderContent={() => (
            <LocationModal
              citiesConfig={citiesConfig}
              item={itemActive}
              control={control}
              setValue={setValue}
              getValues={getValues}
              onClose={() => setOpenLocation(false)}
              isActive={openLocation}
            />
          )}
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
