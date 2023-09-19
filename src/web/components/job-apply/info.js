import { device } from '@/styles/break-points';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { ModalHeader } from '../listing/filter/modals/style';
import { useForm } from 'react-hook-form';
import { applyJobConfig } from './data';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { ModalOptionRecruit } from './sub-modal/option-recruit';
import { ModalConfirmQuit } from './sub-modal/confirm-quit';
import { ValidateCandidateModal } from './sub-modal/validate-candidate';
import {
  InputArea,
  InputDisable,
  InputItem,
  InputOption,
  InputText,
  InputValidate
} from '../common/recruit';

const ModalContentWrapper = styled.div`
  ${device.down.lg`
        padding-bottom: 80px; 
    `}
`;

const ModalInputWrapper = styled.div`
  padding: 24px 16px;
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
  button {
    background-color: #079449;
    border-radius: 8px;
    padding: 11px 16px;
    font-weight: 700;
    font-size: 15px;
    line-height: 22px;
    color: #ffffff;
    width: 100%;
    height: 40px;
  }
`;

export const BlockDetail = styled.div`
  .label {
    color: #000;
    font-size: 14px;
    font-weight: 700;
    line-height: 150%;
    margin-bottom: 8px;
  }
`;

const InputRender = props => {
  const { item, jobConfig, getValues, setValue, detail } = props;

  const valueForm = getValues(item.name);
  const [inputValue, setInputValue] = useState('');
  const [jobType, setJobType] = useState({});

  //** Effects */
  useEffect(() => {
    if (valueForm) {
      getValue(valueForm);
    }
  }, [valueForm]);

  useEffect(() => {
    if (jobConfig) {
      if (item.input_type == Constant.input_type.disable) {
        let itemFind = jobConfig.job_types?.find(
          ele => ele.id == detail.job_types
        );

        if (itemFind) {
          setJobType(itemFind);
        }
      }
    }
  }, [item, jobConfig]);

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
          disable: <InputDisable {...props} jobType={jobType} />,
          textarea: (
            <InputArea
              {...props}
              inputValue={inputValue}
              setInputValue={setInputValue}
            />
          ),
          validate: <InputValidate {...props} valueForm={valueForm} />
        }[item.input_type]
      }
    </>
  );
};

export const JobApplyInfo = props => {
  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();
  console.log('self :>> ', self);

  const { isActive, setActive, jobConfig, detail } = props;

  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  const [activeValidate, setActiveValidate] = useState(false);
  const [isQuit, setIsQuit] = useState(false);
  const [isCandidate, setIsCandidate] = useState(false);
  const [dataAddPassword, setDataAddPassword] = useState(null);

  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    register,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  /** Functions */
  const onSubmit = data => {};

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

  const openValidate = item => {
    setItemActive(item);
    setActiveValidate(true);
  };

  return (
    <>
      <ModalContentWrapper>
        <ModalHeader
          label="Ứng tuyển"
          onClose={() => setIsQuit(true)}
          isAll={true}
        />

        <ModalInputWrapper className="mb-scroll-y">
          <form
            onSubmit={handleSubmit(onSubmit)}
            autoComplete="off"
            id="my-form"
          >
            {applyJobConfig.map(ele => {
              return (
                <BlockDetail key={ele.id}>
                  <h3 className="label">{ele.label}</h3>
                  {ele.items.map(item => {
                    return (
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
                        detail={detail}
                      />
                    );
                  })}
                </BlockDetail>
              );
            })}
          </form>
        </ModalInputWrapper>

        <ModalFooter>
          <button type="submit" form="my-form">
            Ứng tuyển
          </button>
        </ModalFooter>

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

        {isQuit && (
          <ModalConfirmQuit
            setActive={setActive}
            setQuit={setIsQuit}
            active={isQuit}
          />
        )}

        {activeValidate && (
          <ValidateCandidateModal
            active={activeValidate}
            setActive={setActiveValidate}
            jobConfig={jobConfig}
            item={itemActive}
            setValueForm={setValue}
            clearErrorsForm={clearErrors}
            setDataAddPassword={setDataAddPassword}
            setIsCandidate={setIsCandidate}
            self={self}
            dispatch={dispatch}
          />
        )}
      </ModalContentWrapper>
    </>
  );
};
