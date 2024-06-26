import React, { useEffect, useState } from 'react';
import { ErrorSpan, InputItemDetail, InputItemWrapper, Title } from './style';
import { Constant } from '@/resources';
import { useWatch } from 'react-hook-form';
import { useAppContext } from '@/context';

const experienceId = 601;

export const InputItem = ({
  item,
  setValue,
  errors,
  register,
  hiddenFields,
  activeNoExperience,
  jobConfig,
  control,
  clearErrors
}) => {
  const [options, setOptions] = useState([]);
  const [disable, setDisable] = useState(false);

  const formValue = useWatch({ name: item.name, control });
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  useEffect(() => {
    const dataSources = item.dataSources;
    let options = [];
    if (dataSources) {
      // Lấy option từ config.
      if (dataSources.from === Constant.dataSources.job_config) {
        options = jobConfig?.[dataSources.name] || [];
      }
    } else {
      options = item.options;
    }

    if (hiddenFields) {
      const hiddenIds = hiddenFields[item.name] || [];
      setOptions(options.filter(i => !hiddenIds.includes(i.id)));
    } else {
      setOptions(options);
    }
  }, [
    hiddenFields,
    jobConfig,
    item.dataSources,
    item.name,
    setValue,
    item.options
  ]);

  useEffect(() => {
    if (activeNoExperience && activeNoExperience.experience) {
      setValue(
        Object.keys(activeNoExperience)[0],
        activeNoExperience.experience
      );

      if (item.name == Constant.input_name.experience) {
        setDisable(true);
      }
      clearErrors(Object.keys(activeNoExperience)[0]);
    } else {
      if (formValue == experienceId) {
        setValue(Constant.input_name.experience, '');
      }
      if (item.name == Constant.input_name.experience) {
        setDisable(false);
      }
    }
  }, [activeNoExperience, clearErrors, formValue, item.name, setValue]);

  /* set default value for field - is_ready */
  useEffect(() => {
    const { defaultValue } = item;
    if (Object.hasOwn(item, 'defaultValue')) {
      setValue(item.name, defaultValue);
    }
  }, [item, setValue]);

  const handleClick = selectedItem => {
    const formValue = selectedItem.hasOwnProperty('value')
      ? selectedItem.value
      : selectedItem.id;

    if (getIsActive(selectedItem)) {
      if (!isFieldReady(item.name)) {
        setValue(item.name, '');
      }
    } else {
      setValue(item.name, formValue, {
        shouldValidate: true
      });
    }
  };

  const getIsActive = item => {
    if (item.hasOwnProperty('value')) return item.value === formValue;

    return item.id === formValue;
  };

  const getValidation = () => {
    const validation = {};

    if (item.is_required) {
      validation.validate = v =>
        (v !== '' && v !== undefined && v !== null) ||
        'Vui lòng chọn ' + (item.message || item.label);
    }

    return validation;
  };

  const isFieldReady = field => {
    return Constant.dataSources.is_ready === field;
  };

  return (
    <div>
      <Title>
        <h3 className="label">
          {item.label} {item.is_required && <span className="required">*</span>}
        </h3>
      </Title>

      <InputItemWrapper error={!!errors?.[item.name]}>
        {options.map(child => (
          <InputItemDetail
            key={child.id}
            item={child}
            handleClick={() => handleClick(child)}
            active={getIsActive(child)}
            disable={disable}
            isMobile={isMobile}
          />
        ))}

        <input
          {...register(item.name, getValidation())}
          aria-hidden="true"
          tabIndex={-1}
          className="hidden-input"
          readOnly
        />
      </InputItemWrapper>

      {errors?.[item.name] && (
        <ErrorSpan>{errors?.[item.name].message}</ErrorSpan>
      )}
    </div>
  );
};
