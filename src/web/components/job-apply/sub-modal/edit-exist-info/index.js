import { useEffect, useState } from 'react';
import { ModalOptionRecruit } from '../option-recruit';
import styled from 'styled-components';
import { Button } from '@/components/common/form';
import { useForm } from 'react-hook-form';
import { device } from '@/styles/break-points';
import { editExistInfoConfig } from '../../data';
import { Constant } from '@/resources';
import { InputRender } from '@/components/common/recruit/input-render';
import Popup, { PopupType } from '@/components/common/popup';
import { LocationModal } from '@/components/common/recruit-ai';
import { useAppContext } from '@/context';

const ModalInputWrapper = styled.div`
  padding: 24px 16px;
  position: relative;

  ${device.down.lg`
    padding: 16px 12px;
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

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const EditExistInfoModal = ({
  onClose,
  jobConfig,
  detail,
  onApply,
  jobseeker,
  openEditInfo,
  loading,
  categoryConfig,
  citiesConfig
}) => {
  const {
    state: {
      user: { self }
    }
  } = useAppContext();
  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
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
    reset,
    formState: { errors }
  } = useForm({ mode: 'onBlur', defaultValues: { ...jobseeker } });

  const has_experience = watch('has_experience');

  useEffect(() => {
    dataLayer.push({
      event: 'edit_form_view',
      post_id: detail.id,
      post_category: categoryConfig[detail.category_id]?.name || null,
      post_category2: categoryConfig[detail.subcategory_id]?.name || null,
      company_id: detail.business?.user_id || null,
      company_name: detail.business?.name || null,
      salary: detail.price_display,
      location: detail.location,
      user_id: self?.id ?? null
    });
  }, []);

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

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

  const onOpenLocation = item => {
    setItemActive(item);
    setOpenLocation(true);
  };

  return (
    <>
      <Popup
        open={openEditInfo}
        type={PopupType.subModal}
        onClose={onClose}
        isSubModal
        scrollBody
        closeWhenClickOutside={false}
        headerConfig={{ title: 'Chỉnh sửa hồ sơ' }}
        body={
          <ModalInputWrapper>
            <form
              onSubmit={handleSubmit(onApply)}
              autoComplete="off"
              id="edit-info"
            >
              <Stack>
                {editExistInfoConfig.map(ele => (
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
                          jobConfig={jobConfig}
                          detail={detail}
                          control={control}
                          hiddenFields={hiddenFields}
                          activeNoExperience={activeNoExperience}
                          watch={watch}
                          citiesConfig={citiesConfig}
                          onOpenLocation={onOpenLocation}
                          showRequired={item?.is_required || false}
                        />
                      ))}
                    </Stack>
                  </BlockDetail>
                ))}
              </Stack>
            </form>
          </ModalInputWrapper>
        }
        footer={
          <Button
            type="submit"
            form="edit-info"
            variant={'solidBlue'}
            spinner={loading}
          >
            Lưu và ứng tuyển ngay
          </Button>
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
    </>
  );
};
