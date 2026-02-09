import React, { useEffect, useMemo, useState } from 'react';

import { useFieldArray } from 'react-hook-form';
import { BENEFIT_DATA } from '@/resources/benefit';
import { IconContent } from '@/components/common/button/icon/icon-content';
import { InputText } from '@/components/common/recruit-ai';

const OptionBenefits = props => {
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

  const [optionsData, setOptionsData] = useState([]);

  const { fields, append } = useFieldArray({
    control,
    name: 'benefits'
  });

  const benefitValues = watch('benefits') || [];

  const selectedBenefits = useMemo(() => {
    return benefitValues.map(b => b?.name?.trim()).filter(Boolean);
  }, [benefitValues]);

  useEffect(() => {
    const getRandomBenefit = [...BENEFIT_DATA]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);

    setOptionsData(getRandomBenefit);
  }, []);

  useEffect(() => {
    if (
      fields.length === 0 &&
      (!record?.benefits || record.benefits.length === 0)
    ) {
      Array.from({ length: 3 }).forEach((_, index) => {
        append({ id: 1000 + index, name: '' });
      });
    }
  }, [fields.length, append, record]);

  const getInputItem = index => {
    return {
      ...item,
      name: `benefits.${index}.name`,
      placeholder: `Đãi ngộ ${index + 1}`,
      label: `Đãi ngộ (${index + 1})`,
      max_length: 100
    };
  };

  const handleSelectBenefit = option => {
    const isAlreadySelected = selectedBenefits.includes(option.name);
    if (isAlreadySelected) return;

    const indexEmpty = benefitValues.findIndex(b => !b?.name?.trim());
    if (indexEmpty === -1) return;

    setValue(`benefits.${indexEmpty}.name`, option.name, {
      shouldValidate: true,
      shouldDirty: true
    });

    const recordTemp = { ...record };
    recordTemp[`benefits.${indexEmpty}.name`] = option.name;
    setRecord(recordTemp);

    trigger(`benefits.${indexEmpty}.name`);
  };

  const handleRemove = option => {
    const indexFound = benefitValues.findIndex(b => b?.name === option.name);
    if (indexFound === -1) return;

    setValue(`benefits.${indexFound}.name`, '', {
      shouldValidate: true,
      shouldDirty: true
    });

    const recordTemp = { ...record };
    recordTemp[`benefits.${indexFound}.name`] = '';
    setRecord(recordTemp);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="text-[#000] text-sm">
        Tin đăng của bạn được hiển thị thêm những Đãi ngộ hấp dẫn của công việc.
        Cung cấp thêm thông tin để chúng tôi giúp bạn nổi bật hơn nhé!
      </div>

      <div className="flex flex-col">
        {fields.map((field, index) => (
          <div key={`${field.id}-${index}`} className="flex items-center gap-2">
            <div className="flex-1">
              <InputText
                item={getInputItem(index)}
                register={register(`benefits.${index}.name`)}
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
              />
            </div>
          </div>
        ))}

        <div className="flex flex-col gap-4 mt-4">
          <div className="text-sm text-[#181414]">Gợi ý dành cho bạn:</div>
          <div className="flex flex-row gap-2 flex-wrap">
            {optionsData.map((option, inx) => {
              const isFull = benefitValues.length >= 3;

              const isItemSelected = benefitValues.some(
                b => option.name === b.name
              );

              return (
                <div
                  key={option.id + inx}
                  className={`flex flex-row gap-1 rounded-lg pl-4 pr-2 py-2 text-sm 
                    ${
                      isItemSelected
                        ? 'text-[#084AB9] bg-[#ECF6FE] '
                        : ' bg-[#F4F3F6] cursor-pointer '
                    }
                     ${isFull ? 'cursor-not-allowed' : ' '}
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

export default OptionBenefits;
