import React, { useState, useEffect, useRef } from 'react';
import { CheckBox, ItemOption, WrapperInput, WrapperOption } from './styled';
import { OptionApi } from '@/components/common/recruit-ai';
import { useOnClickOutside } from '@/hooks/use-click-outside';

const OptionInput = props => {
  const {
    dataOptions,
    itemActive,
    setValue,
    item,
    watch,
    setItemActive,
    clearErrors
  } = props;

  const refOption = useRef(null);
  const [values, setValues] = useState([]);
  const refInput = useRef(null);

  useEffect(() => {
    if (!!watch(item.name)) {
      if (item.multiple) {
        setValues(watch(item.name));
      } else {
        setValues([watch(item.name)]);
      }
    }
  }, []);

  useEffect(() => {
    if (!watch(item?.name) || watch(item?.name)?.length < 1) {
      setValues([]);
      setValue(item.name, '');
    }
  }, [watch(item?.name)]);

  useOnClickOutside(refInput || refOption, () => {
    if (
      dataOptions.length > 0 &&
      refOption?.current?.contains(event.target) === false
    ) {
      setItemActive({});
    }
  });

  const setCheckbox = value => {
    clearErrors(item.name);
    if (!item.multiple) {
      if (value.id === watch(item.name)) return;
      setValue(item.name, value.id ?? '');
      setValues([value.id]);
      setItemActive({});
    } else {
      // Chọn nhiều
      let valuesTemp = [...values];
      if (valuesTemp.includes(value.id)) {
        valuesTemp = valuesTemp.filter(item => item !== value.id);
      } else {
        valuesTemp.push(value.id);
      }
      setValue(item.name, valuesTemp);
      setValues(valuesTemp);
    }
  };

  return (
    <WrapperInput ref={refInput}>
      <OptionApi {...props} />

      {itemActive.name === item?.name && dataOptions.length > 0 && (
        <WrapperOption className="mb-scroll-y" ref={refOption}>
          {dataOptions.map((option, index) => {
            const itemSelect = values.includes(option.id);
            const disable =
              item.multiple && item.maxOptions === values.length && !itemSelect;
            return (
              <ItemOption
                key={option.id}
                onClick={() => !item.multiple && setCheckbox(option)}
                multiple={item.multiple}
              >
                <label>
                  <span>{option.name}</span>
                </label>

                <CheckBox
                  type="checkbox"
                  checked={values.includes(option.id)}
                  onChange={() => setCheckbox(option)}
                  name={option.name}
                  disabled={disable}
                  multiple={item.multiple}
                />
              </ItemOption>
            );
          })}
        </WrapperOption>
      )}
    </WrapperInput>
  );
};

export default OptionInput;
