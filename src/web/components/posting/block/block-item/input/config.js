import { useEffect, useState } from 'react';

import { Constant } from 'resources';

import {
  InputSelect,
  InputPlaceholder,
  InputWrapper,
  ErrorSpan
} from './style';

import { storage } from 'browser/storage';

export const InputConfig = props => {
  const {
    record,
    setRecord,
    start,
    user,
    userInfo,
    getConfigByFlowID,
    pos,
    setPos,
    setConfig,
    isEdit,
    config,
    clearErrors,
    configError,
    setFiles,
    setUploadFor
  } = props;

  const [value, setValue] = useState('');
  const [active, setActive] = useState(false);
  const [activeWarning, setActiveWarning] = useState(false);

  useEffect(() => {
    let name = '';
    Constant.default_category_list.forEach(element => {
      if (record[element]) {
        name += element != Constant.filters.field.category_id ? ' / ' : '';
        name += start.categories[record[element]].name;
      }
    });
    setValue(name);
  }, [record]);

  const clearData = event => {
    if (event.target == event.currentTarget) {
      event.stopPropagation();
      let temp = {};
      temp[Constant.posting.anonymous] = record[Constant.posting.anonymous];
      if (temp[Constant.posting.anonymous]) {
        temp[Constant.posting.name] = record[Constant.posting.name];
        temp[Constant.posting.phone] = record[Constant.posting.phone];
      }
      setRecord(temp);
      setConfig({});
      storage.removeCache(Constant.posting_classified.key);
      clearErrors();
    }
  };

  const openModal = () => {
    if (!isEdit) {
      setActive(true);
    }
  };

  return (
    <>
      <InputWrapper className={isEdit ? 'disable' : ''} error={configError}>
        <InputPlaceholder
          isShow={value != ''}
          isDisable={isEdit}
          error={configError}
        >
          Danh mục <span>*</span>
        </InputPlaceholder>
        <InputSelect
          value={value}
          handler={openModal}
          isDisable={isEdit}
          clearData={clearData}
          aria-invalid={configError}
          isError={configError}
        />
        {configError && (
          <ErrorSpan>
            Vui lòng chọn danh mục trước để tiếp tục đăng tin
          </ErrorSpan>
        )}
      </InputWrapper>
      {/* {active && 
        <ModalTree
          active={active}
          setActive={setActive}
          start={start}
          user={user}
          userInfo={userInfo}
          record={record}
          setRecord={setRecord}
          getConfigByFlowID={getConfigByFlowID}
          pos={pos}
          setPos={setPos}
          setConfig={setConfig}
          setActiveWarning={setActiveWarning}
          activeWarning={activeWarning}
          config={config}
          setFiles={setFiles}
          setUploadFor={setUploadFor}
        />
      }
      {activeWarning &&
        <ModalWarning
          setActive={setActive}
          setActiveWarning={setActiveWarning}
          setRecord={setRecord}
          record={record}
        />
      } */}
    </>
  );
};
