import { useEffect, useState } from 'react';
import {
  InputPlaceholder,
  InputWrapper,
  Input,
  InputSelect,
  ErrorSpan,
  DescriptionField
} from './style';
import { validationsPostings } from '@/utils/validation';
import dynamic from 'next/dynamic';
const ModalList = dynamic(() => import('../modal/modal-list'));

export const ListInput = props => {
  const {
    item,
    register,
    setValue,
    errors,
    apiCodeGetData,
    dataListAPI,
    setDataListAPI,
    config,
    options,
    setOptions,
    record,
    setRecord,
    modalLoading,
    setModalLoading,
    clearErrors,
    isEdit,
    actionSaveLocalStore
  } = props;

  const [active, setActive] = useState(false);
  const [isDisable, setDisable] = useState(false);
  const [data, setData] = useState(item.options ?? []);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (!item.options) {
      setData(options);
    }
  }, [options, item]);

  useEffect(() => {
    if (
      record[item.name] &&
      record[item.name] != 0 &&
      record[item.name] != []
    ) {
      let id = record[item.name];
      if (!item.options && dataListAPI[item.ds.code]) {
        let findIndex = Object.keys(dataListAPI[item.ds.code]).find(
          ele => dataListAPI[item.ds.code][ele].id == id
        );
        if (findIndex) {
          setLabel(dataListAPI[item.ds.code][findIndex].name);
        }
      } else {
        let newLabel = data.find(item => item.id == id);
        setLabel(newLabel?.name);
      }
      if (actionSaveLocalStore) {
        actionSaveLocalStore();
      }
    } else {
      setLabel('');
      setValue(item.name, '');
    }
  }, [record, dataListAPI]);

  useEffect(() => {
    let disableBy = false;
    if (item.disabled_by) {
      disableBy = record[config.items[item.disabled_by].name] ? true : false;
    }

    let disableByParent = false;
    if (item.parent_id && item.parent_id > 0) {
      disableByParent = record[config.items[item.parent_id].name]
        ? false
        : true;
    }

    setDisable(disableByParent || disableBy);
    if (isEdit) {
      item.is_editable ? null : setDisable(true);
    }
  }, [record]);

  useEffect(() => {
    if (record[item.name]) {
      setValue(item.name, record[item.name]);
      if (item.ds && apiCodeGetData[item.ds.code]) {
        apiCodeGetData[item.ds.code](item);
      }
    }
  }, [record[item.name]]);

  const openModal = () => {
    if (!item.options && item.ds) {
      setOptions([]);
      isDisable ? null : apiCodeGetData[item.ds.code](item);
    }
    setActive(!isDisable);
  };

  const clearData = event => {
    if (event.target == event.currentTarget) {
      event.stopPropagation();
      let temp = { ...record };
      delete temp[item.name];
      setValue(item.name, '');
      if (item.dependents) {
        item.dependents.forEach(id => {
          for (let key in temp) {
            if (key == config.items[id].name) {
              delete temp[key];
              setValue(temp[key], '');
            }
          }
        });
      }
      if (item.disableds) {
        item.disableds.forEach(id => {
          for (let key in temp) {
            if (key == config.items[id].name) {
              delete temp[key];
              setValue(temp[key], '');
            }
          }
        });
      }
      setRecord(temp);
    }
  };

  return (
    <>
      {item?.description && (
        <DescriptionField>{item.description}</DescriptionField>
      )}
      <InputWrapper
        className={isDisable ? 'disable' : ''}
        aria-invalid={!!errors[item.name]}
        id={item.name}
        widthItem={item.width}
      >
        <InputPlaceholder
          isShow={label != ''}
          className={isDisable ? 'disable' : ''}
          error={!!errors[item.name]}
        >
          {item.label}
          {item.is_required && <span> * </span>}
        </InputPlaceholder>
        <Input
          {...register(item.name, validationsPostings(item))}
          tabIndex={-1}
          className="hidden-input"
          aria-invalid={!!errors[item.name]}
        />
        <InputSelect
          value={label}
          handler={openModal}
          clearData={clearData}
          isDisable={isDisable}
          aria-invalid={item.is_required ? !!errors[item.name] : false}
        />
        {errors[item.name] && (
          <ErrorSpan>{errors[item.name].message}</ErrorSpan>
        )}
      </InputWrapper>
      {active && (
        <ModalList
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
