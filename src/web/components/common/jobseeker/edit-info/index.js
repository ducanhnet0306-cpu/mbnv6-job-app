import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Button, ButtonVariant } from '@/components/common/form';
import { useForm } from 'react-hook-form';
import { jobseekerServices } from '@/services';
import { toast } from 'react-toastify';
import { editInfoConfig } from './data';
import { ModalOptionRecruit } from '@/components/job-apply/sub-modal/option-recruit';
import { LocationModal } from '../../recruit';
import { AddEmailModal } from '@/components/job-apply/sub-modal/validate-candidate';
import { bodyOverflow } from '@/utils/common';
import Popup, { PopupType } from '../../popup';
import { Constant } from '@/resources';
import InputWithError from './input-with-error';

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

  // Upload avatar state.
  const [uploading, setUploading] = useState(false);

  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    register,
    control,
    watch,
    setError,
    setFocus,
    reset,
    formState: { errors, dirtyFields }
  } = useForm({ mode: 'onBlur', defaultValues: { ...jobseeker } });

  const has_experience = watch('has_experience');

  const isJobTypeDelete = jobseeker?.is_job_type_delete;
  const isUpdateLocation = jobseeker?.locations?.length <= 1;

  const hasReviewError =
    jobseeker?.process_state === Constant.reviewStatus.rejected &&
    jobseeker?.error_message_display &&
    Object.keys(jobseeker.error_message_display).length > 0;

  useEffect(() => {
    if (jobseeker?.locations?.length > 0) {
      const { locations } = jobseeker;
      let values = jobseeker;
      values = {
        ...values,
        cities: [locations[0]],
        districts: locations.slice(1)
      };
      delete values.locations;
      reset({ ...values });
    }
  }, [jobseeker]);

  useEffect(() => {
    if (has_experience?.toString() === 'true') {
      setHiddenFields({
        ...hiddenFields,
        experience: [Constant.syscodes.noExperienceId]
      });
    } else if (has_experience?.toString() === 'false') {
      const experiences = jobConfig.experience || [];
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

  useEffect(() => {
    if (isJobTypeDelete) {
      setValue('job_types', []);
      setError('job_types', {
        type: 'custom',
        message: 'Bạn cần cập nhật ngành nghề mới'
      });
    }
  }, [isJobTypeDelete]);

  useEffect(() => {
    if (isUpdateLocation) {
      setError('districts', {
        type: 'custom',
        message: 'Bạn cần cập nhật thông tin Quận/huyện'
      });
    }
  }, [isUpdateLocation]);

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

  const onSaveAndApply = async values => {
    let data = {
      ...values
    };
    if (values?.cities) {
      data = {
        ...data,
        locations: [...values.cities, ...values.districts]
      };
    }
    delete data?.cities;
    delete data?.districts;

    const getWards =
      data?.locations &&
      data?.locations?.length > 0 &&
      data?.locations.filter((_, index) => index !== 0);
    setLoading(true);
    const resp = await jobseekerServices.edit(data);
    setLoading(false);
    if (resp.success) {
      dataLayer.push({
        event: 'cv_updated',
        user_id: self?.id ?? null,
        jobseeker_id: data?.user_id ?? null,
        jobseeker_g: data?.gender ?? null,
        jobseeker_a: data?.age ?? null,
        jobtypes: data?.job_types ?? null,
        cities:
          data?.locations && data?.locations?.length > 0
            ? [data?.locations[0]]
            : [],
        wards: getWards
      });

      toast.success(resp.data.message);
      onCloseAndReload(true);
    } else {
      toast.error(resp.error.message);
    }
  };

  /** dirtyFields: { field: true } hoặc { field: [{ child: true }]},
   * reviewErrors: { field: [] } hoặc { field: [{ child: [] }]}
   */
  const checkDisableSave = (dirtyFields, reviewErrors) => {
    if (uploading) {
      return true;
    }

    let disableSave = false;

    if (hasReviewError && reviewErrors) {
      // Chỉ enable save button khi đã sửa hết fields lỗi.
      const errorKeyValuePairs = Object.entries(reviewErrors);
      for (const [errorField, errors] of errorKeyValuePairs) {
        if (errors.length > 0) {
          if (dirtyFields.hasOwnProperty(errorField) === false) {
            disableSave = true;
            break;
          }

          const dirtyField = dirtyFields[errorField];
          // Case useFieldArray (experiences) cần loop danh sách errors cũng như dirtyFields.
          // Lúc này dirtyFields có dạng { field: [{ child: true }]},
          // reviewErrors có dạng { field: [{ child: [] }]}.
          if (Array.isArray(dirtyField)) {
            let index = 0;
            for (const errorOfArray of errors) {
              if (!errorOfArray) {
                index++;
                continue;
              }

              const dirtyFieldOfArray = dirtyField[index++];
              // Case field đó chưa "dirty" (== null).
              if (!dirtyFieldOfArray) {
                disableSave = true;
                break;
              }

              if (checkDisableSave(dirtyFieldOfArray, errorOfArray)) {
                disableSave = true;
                break;
              }
            }
          }
        }
      }
    }
    return disableSave;
  };

  const renderFooter = () => {
    let disableSave = checkDisableSave(
      dirtyFields,
      jobseeker.error_message_display
    );

    return (
      <Button
        type="submit"
        form="edit-info"
        variant={ButtonVariant.solidBlue}
        spinner={loading}
        disabled={disableSave}
      >
        Lưu chỉnh sửa
      </Button>
    );
  };

  const getReviewErrors = name => {
    if (hasReviewError) {
      return jobseeker.error_message_display[name];
    }
    return null;
  };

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
                      <InputWithError
                        key={item.id}
                        inputErrors={getReviewErrors(item.name)}
                        inputProps={{
                          item,
                          errors,
                          setValue,
                          getValues,
                          clearErrors,
                          register,
                          setError,
                          openOptions,
                          openValidate,
                          jobConfig,
                          control,
                          watch,
                          hiddenFields,
                          activeNoExperience,
                          citiesConfig,
                          onOpenLocation,
                          initialValue: jobseeker[item.name],
                          setUploading
                        }}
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

      {openAddEmail && (
        <AddEmailModal
          active={openAddEmail}
          setActive={setOpenAddEmail}
          jobConfig={jobConfig}
          item={itemActive}
          setValueForm={setValue}
          clearErrorsForm={clearErrors}
          valueForm={getValues('email')}
          initialValue={jobseeker.email}
        />
      )}
    </>
  );
};
