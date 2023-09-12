import { device } from '@/styles/break-points';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { ModalHeader } from '../listing/filter/modals/style';
import { useForm } from 'react-hook-form';
import { configDataRecruit } from './data';
import { useAppContext } from '@/context';
import {
  InputDisable,
  InputItem,
  InputOption,
  InputText
} from '../common/form';
import { Constant } from '@/resources';

const ModalContentWrapper = styled.div`
  ${device.down.lg`
        padding-bottom: 80px; 
    `}
`;

const ModalInputWrapper = styled.div`
  padding: 24px 16px;
  position: relative;
  margin-right: 5px;
  ${device.up.lg`
    height: 70vh;
  `}
`;

export const BlockDetail = styled.div`
  .label {
    color: #000;
    font-size: 14px;
    font-weight: 700;
    line-height: 150%;
    margin-bottom: 16px;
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

  // console.log('jobType: ', jobType);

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
          item: <InputItem {...props} valueForm={valueForm} />,
          disable: <InputDisable {...props} jobType={jobType} />,
          textarea: <></>
        }[item.input_type]
      }
    </>
  );
};

export const JobApplyInfo = props => {
  const { isActive, setActive, jobConfig, detail } = props;

  const [itemActive, setItemActive] = useState({ name: '' });
  const [activeOption, setActiveOption] = useState(false);
  const [activeValidate, setActiveValidate] = useState(false);

  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  /** Functions */
  const onSubmit = () => {};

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
          onClose={() => setActive(false)}
          isAll={true}
        />

        <ModalInputWrapper className="mb-scroll-y">
          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            {configDataRecruit.map(ele => {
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
      </ModalContentWrapper>
    </>
  );
};
