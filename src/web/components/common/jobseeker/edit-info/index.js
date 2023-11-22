import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Button, ButtonVariant } from '@/components/common/form';
import { useForm } from 'react-hook-form';
import { device } from '@/styles/break-points';
import { jobseekerServices } from '@/services';
import { toast } from 'react-toastify';
import { editInfoConfig } from './data';
import { ModalOptionRecruit } from '@/components/job-apply/sub-modal/option-recruit';
import { LocationModal } from '../../recruit';
import {
  AddEmailModal,
  AddPhoneModal
} from '@/components/job-apply/sub-modal/validate-candidate';
import { bodyOverflow } from '@/utils/common';
import Popup, { PopupType } from '../../popup';
import { Constant } from '@/resources';
import { InputRender } from '../../recruit/input-render';

const ModalInputWrapper = styled.div`
  padding: 16px 12px;
  position: relative;

  form {
    display: flex;
    flex-direction: column;
    gap: 32px;
  }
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
    setError,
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
                        setError={setError}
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
          maxOption={itemActive.maxOptions}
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
