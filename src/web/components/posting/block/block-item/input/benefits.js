import React, { useEffect, useState } from 'react';
import { InputText } from './text';
import { useFieldArray } from 'react-hook-form';
import { BENEFIT_DATA } from '@/resources/benefit';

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
    watch
  } = props;
  console.log('item >>', item);
  const [options, setOptions] = useState([' ', ' ', ' ']);
  const [optionsData, setOptionsData] = useState([]);
  useEffect(() => {
    const getRandomBenefit = [...BENEFIT_DATA]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);
    setOptionsData(getRandomBenefit);
  }, []);

  useEffect(() => {
    console.log('watch >>', watch('benefits'));
  }, [watch]);
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'benefits',
    rules: { minLength: 3, maxLength: 3 }
  });

  useEffect(() => {
    if (
      fields.length === 0 &&
      (!record?.benefits || record.benefits.length === 0)
    ) {
      options.map(i => append(i));
    }
  }, [, append, record, setOptions]);

  const getInputItem = index => {
    return {
      ...item,
      name: `benefits.${index}`,
      placeholder: `Đãi ngộ ${index + 1}`,
      label: `Đãi ngộ (${index + 1})`
    };
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="text-[#000] text-sm">
        Tin đăng của bạn được hiển thị thêm những Đãi ngộ hấp dẫn của công việc.
        Cung cấp thêm thông tin để chúng tôi giúp bạn nổi bật hơn nhé!
      </div>
      <div className="flex flex-col">
        {fields.map((field, index) => (
          <div key={`${field.id}+${index}`} className="flex items-center gap-2">
            <div className="flex-1">
              <InputText
                item={getInputItem(index)}
                register={register}
                setValue={setValue}
                errors={errors}
                record={record}
                isEdit={isEdit}
                setRecord={setRecord}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OptionBenefits;
