import { useEffect, useState } from 'react';

import { InputPlaceholder, InputWrapper, Input, InputSelect } from './style';

import { validationsPostings } from 'utils/validation';
import { Constant } from 'resources';
import ModalMultiCheckBox from '../modal/modal-multicheckbox';

export const InputMultiCheckbox = props => {
  const {
    item,
    register,
    setValue,
    errors,
    dataListAPI,
    setDataListAPI,
    config,
    record,
    setRecord,
    modalLoading,
    setModalLoading,
    clearErrors,
    isEdit
  } = props;

  const [active, setActive] = useState(false);
  const [label, setLabel] = useState('');
  const data = item.options ?? [];

  useEffect(() => {
    if (record[item.name] && record[item.name].length > 0) {
      let temp = record[item.name];
      let listTemp = [];
      data.forEach(ele => {
        temp.forEach(item => {
          if (ele.id == item) {
            listTemp.push(ele.name);
          }
        });
      });
      setLabel(listTemp.join(', '));
      setValue(item.name, record[item.name]);
    } else {
      setLabel('');
    }
  }, [record]);

  const openModal = () => {
    if (isEdit ? !item.is_editable : false) return;
    setActive(true);
  };

  const clearData = event => {
    if (event.target == event.currentTarget) {
      event.stopPropagation();
      let temp = { ...record };
      delete temp[item.name];
      setRecord(temp);
      setValue(item.name, []);
    }
  };

  return (
    <>
      <InputWrapper
        aria-invalid={!!errors[item.name]}
        id={item.name}
        widthItem={item.width}
      >
        <InputPlaceholder isShow={label != ''} error={!!errors[item.name]}>
          {item.label} {item.is_required && <span>*</span>}
        </InputPlaceholder>
        <Input
          {...register(item.name, validationsPostings(item))}
          type="hidden"
        />
        <InputSelect
          value={label}
          handler={openModal}
          clearData={clearData}
          aria-invalid={item.is_required ? !!errors[item.name] : false}
        />
      </InputWrapper>
      {active && (
        <ModalMultiCheckBox
          active={active}
          setActive={setActive}
          item={item}
          setValue={setValue}
          record={record}
          setRecord={setRecord}
          options={data}
          config={config}
          modalLoading={modalLoading}
          setModalLoading={setModalLoading}
          clearErrors={clearErrors}
          dataListAPI={dataListAPI}
          setDataListAPI={setDataListAPI}
        />
      )}
    </>
  );
};
