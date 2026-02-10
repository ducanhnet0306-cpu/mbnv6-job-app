import React, { useEffect, useMemo, useState } from 'react';
import { useFieldArray } from 'react-hook-form';
import { BENEFIT_DATA } from '@/resources/benefit';
import { IconContent } from '@/components/common/button/icon/icon-content';
import { InputText } from './text';

const getValuesField = valueField => {
  const value = valueField || '';
  const arr = value
    ? value
        ?.trim()
        ?.split('@-@')
        .map(item => item.trim())
        .filter(Boolean)
    : [];
  return arr;
};

const TextMultiple = props => {
  const {
    isEdit,
    item,
    register,
    setValue,
    errors,
    record,
    setRecord,
    control,
    watch,
    clearErrors,
    trigger
  } = props;
  const filedName = item.name;

  const inputCount = item.input_count || 3;
  const [optionsData, setOptionsData] = useState([]);
  const [listValue, setListValue] = useState([]);

  const { fields, append } = useFieldArray({
    control,
    name: `${filedName}`
  });

  useEffect(() => {
    const getRandomBenefit = [...BENEFIT_DATA]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);
    setOptionsData(getRandomBenefit);
  }, []);

  useEffect(() => {
    if (fields.length > 0) return;

    if (!record?.[filedName]) {
      const initList = ['', '', ''];
      setListValue(initList);
      append(initList);
      return;
    }
    const valueField = record?.[filedName] || '';
    const arr = getValuesField(valueField);
    const finalList = [...arr];
    setListValue(finalList);
    const recordTemp = { ...record };

    finalList.forEach((value, index) => {
      recordTemp[`${filedName}.${index}`] = value;
    });
    append(arr);
    setRecord(recordTemp);
  }, [isEdit, record]);

  const getInputItem = index => {
    return {
      ...item,
      name: `${filedName}.${index}`,
      placeholder: `${item.placeholder} ${index + 1}`,
      label: `${item.label} (${index + 1})`,
      max_length: 100
    };
  };
  const handleSelectBenefit = option => {
    const isAlreadySelected = listValue.includes(option.name);

    if (isAlreadySelected) return;
    const indexEmpty = listValue.findIndex(v => !v?.trim());

    if (indexEmpty === -1) return;
    setValue(`${filedName}.${indexEmpty}`, option.name);
    const list = [...listValue];
    list[indexEmpty] = option.name;
    setListValue(list);
    updateRecord(indexEmpty, option.name, list);
  };

  const updateRecord = (index, name, newList) => {
    const listCurrent = newList.filter(i => i?.trim() != '');
    const recordTemp = { ...record };
    const recordItem = listCurrent || [];
    recordTemp[filedName] = recordItem.join('@-@');
    recordTemp[`${filedName}.${index}`] = name;
    setRecord(recordTemp);
  };

  const handleRemove = option => {
    const index = listValue.findIndex(v => v?.trim() === option.name);
    setValue(`${filedName}.${index}`, '');
    const list = [...listValue];
    list[index] = '';
    setListValue(list);
    updateRecord(index, '', list);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="text-[#000] text-sm">
        Tin đăng của bạn được hiển thị thêm những Đãi ngộ hấp dẫn của công việc.
        Cung cấp thêm thông tin để chúng tôi giúp bạn nổi bật hơn nhé!
      </div>
      <div className="flex flex-col">
        {fields.map((field, index) => {
          return (
            <div key={field.id} className="flex items-center gap-2">
              <div className="flex-1">
                <InputText
                  item={getInputItem(index)}
                  register={register}
                  setValue={setValue}
                  errors={errors}
                  record={record}
                  isEdit={isEdit}
                  setRecord={setRecord}
                  control={control}
                  watch={watch}
                  clearErrors={clearErrors}
                  trigger={trigger}
                  isGroup={true}
                  updateRecord={updateRecord}
                  listValue={listValue}
                  setListValue={setListValue}
                />
              </div>
            </div>
          );
        })}
        <div className="flex flex-col gap-4 mt-4">
          <div className="text-sm text-[#181414]">Gợi ý dành cho bạn:</div>
          <div className="flex flex-row gap-2 flex-wrap">
            {optionsData.map((option, inx) => {
              const values = getValuesField(record?.[filedName]);

              const isItemSelected = values.includes(option.name.trim());

              const isFull = values?.length >= 3;
              return (
                <div
                  key={option.id + inx}
                  className={`flex flex-row gap-1 rounded-lg pl-4 pr-2 py-2 text-sm 
                    ${
                      isItemSelected
                        ? 'text-[#084AB9] bg-[#ECF6FE] '
                        : isFull && !isItemSelected
                        ? 'cursor-not-allowed bg-[#F4F3F6] text-[#ADADAD] '
                        : ' bg-[#F4F3F6] cursor-pointer text-[#474747] '
                    }
                  `}
                  onClick={() => {
                    if (!isItemSelected || isFull) handleSelectBenefit(option);
                  }}
                >
                  <div>{option.name}</div>
                  {isItemSelected && (
                    <IconContent
                      icon="/icons/16/close-blue.svg"
                      size={20}
                      className="cursor-pointer"
                      onClick={e => {
                        e.stopPropagation();
                        handleRemove(option);
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
export default TextMultiple;
