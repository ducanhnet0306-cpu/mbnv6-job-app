import { device } from '@/styles/break-points';
import React, { useState } from 'react';
import styled from 'styled-components';
import { ModalHeader } from '../listing/filter/modals/style';
import { useForm } from 'react-hook-form';
import { configDataRecruit } from './data';
import { InputText } from '../common/form/input-text';
import { useAppContext } from '@/context';

const ModalContentWrapper = styled.div`
  ${device.down.lg`
        padding-bottom: 80px; 
    `}
`;

const ModalInputWrapper = styled.div`
  padding: 24px 16px;
  position: relative;
  ${device.up.lg`
    height: 70vh;
  `}
`;

const BlockDetail = styled.div`
  .label {
    color: #000;
    font-size: 14px;
    font-weight: 700;
    line-height: 150%;
    margin-bottom: 16px;
  }
`;

const InputRender = props => {
  const { item, setValue, getValues } = props;

  const [inputValue, setInputValue] = useState('');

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
          )
        }[item.input_type]
      }
    </>
  );
};

export const JobApplyInfo = props => {
  const { isActive, setActive } = props;

  const {
    state: {
      common: { jobConfig }
    }
  } = useAppContext();
  console.log('jobConfig: ', jobConfig);

  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  /** Functions */
  const onSubmit = () => {};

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
