import { useEffect, useState } from 'react';
import { ModalOptionRecruit } from '../option-recruit';
import styled from 'styled-components';
import { Button, ButtonVariant } from '@/components/common/form';
import { useForm } from 'react-hook-form';
import { device } from '@/styles/break-points';
import { editExistInfoConfig } from '../../data';
import { CloseIcon, ModalHeader } from '../../style';
import Modal from '@/components/common/modal';
import { Constant } from '@/resources';
import { InputRender } from '@/components/common/recruit/input-render';

const ModalInputWrapper = styled.div`
  padding: 24px 16px;
  position: relative;

  ${device.down.lg`
    padding: 16px 12px;
    margin-bottom: 80px;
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
  categoryConfig
}) => {
  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  // Thông tin field bị ẩn, option bị ẩn. { key: [id array] }.
  const [hiddenFields, setHiddenFields] = useState({});
  const [activeNoExperience, setActiveNoExperience] = useState({});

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
    dataLayer.push({
      event: 'edit_form_view',
      post_id: detail.id,
      post_category: categoryConfig[detail.category_id]?.name || null,
      post_category2: categoryConfig[detail.subcategory_id]?.name || null,
      company_id: detail.company_id || null,
      company_name: detail.company_name || null,
      salary: detail.price_display,
      location: detail.location
    });
  }, []);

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

  return (
    <>
      <Modal
        isActive={openEditInfo}
        isActiveSubModal={openEditInfo}
        setActive={onClose}
        mobileFull={true}
        cssBody={`
          ${device.up.sm`
            max-width: 522px;
          `}
        `}
        renderContent={() => (
          <>
            <ModalHeader>
              <span />
              <p>Chỉnh sửa hồ sơ</p>
              <CloseIcon type="button" onClick={onClose} />
            </ModalHeader>

            <ModalInputWrapper className="mb-scroll-y">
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
                          />
                        ))}
                      </Stack>
                    </BlockDetail>
                  ))}
                </Stack>
              </form>
            </ModalInputWrapper>
            <ModalFooter>
              <Button
                type="submit"
                form="edit-info"
                variant={ButtonVariant.solidBlue}
                spinner={loading}
              >
                Lưu và ứng tuyển ngay
              </Button>
            </ModalFooter>
          </>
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
          maxOption={itemActive.maxOptions}
        />
      )}
    </>
  );
};
