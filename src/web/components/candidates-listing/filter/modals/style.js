import {
  BtnReset,
  BtnSubmit,
  ModalHeader
} from '@/components/listing/filter/modals/style';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';
import { candidatesFilter } from '../../data';
import { BlockDetail, InputRender } from '@/components/job-apply/info';
import { useState } from 'react';
import { ModalOptionRecruit } from '@/components/job-apply/sub-modal/option-recruit';
import CandidatesSubFilter from './sub-modal';

const ModalInputWrapper = styled.div`
  padding: 16px 16px;
  position: relative;
  margin-right: 5px;
  height: 620px;

  ${device.down.md`
    max-height: 70vh;
  `}
`;

const ModalFooter = styled.div`
  position: sticky;
  bottom: 0;
  background-color: #ffffff;
  z-index: 999;
  border-top: solid 1px #ebebf0;
  display: flex;
  gap: 8px;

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

export const ModalFilter = props => {
  const { setIsActive, jobConfig } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const {
    handleSubmit,
    setValue,
    getValues,
    register,
    control,
    clearErrors,
    formState: { errors }
  } = useForm({
    mode: 'onBlur'
  });

  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);

  //** Effects */
  //** Functions */
  const onSubmit = data => {
    console.log('data: ', data);
  };

  const onReset = () => {};

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

  return (
    <>
      <ModalHeader
        label={isMobile ? 'Lọc nâng cao' : 'Bộ lọc'}
        isAll={true}
        onClose={() => setIsActive(false)}
      />

      <ModalInputWrapper className="mb-scroll-y">
        <form
          onSubmit={handleSubmit(onSubmit)}
          autoComplete="off"
          id="candidate-form"
        >
          {candidatesFilter.map(ele => (
            <BlockDetail key={ele.id}>
              <InputRender
                item={ele}
                setValue={setValue}
                getValues={getValues}
                register={register}
                jobConfig={jobConfig}
                control={control}
                openOptions={openOptions}
              />
            </BlockDetail>
          ))}
        </form>
      </ModalInputWrapper>

      <ModalFooter>
        <BtnReset onClick={onReset}>Đặt lại</BtnReset>
        <BtnSubmit type="submit" form="candidate-form">
          Áp dụng
        </BtnSubmit>
      </ModalFooter>

      {activeOption && (
        <CandidatesSubFilter
          active={activeOption}
          setActive={setActiveOption}
          jobConfig={jobConfig}
          setValue={setValue}
          getValues={getValues}
          itemActive={itemActive}
          clearErrors={clearErrors}
        />
      )}
    </>
  );
};
