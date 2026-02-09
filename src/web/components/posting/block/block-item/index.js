import { Fragment, useEffect, useState } from 'react';
import {
  BlockItemContentWrapperSpecial,
  BlockItemLabelSpecial,
  BlockItemWrapper,
  LoadingItem
} from './styled';
import {
  InputCheckBox,
  InputDate,
  InputMedia,
  InputMultiCheckbox,
  InputNumber,
  InputRadio,
  InputReadOnly,
  InputShortListSpecial,
  InputSpin,
  InputText,
  InputTextArea,
  ListInput
} from './input';
import OptionBenefits from './input/benefits';

const BlockItem = props => {
  const {
    item,
    cities,
    record,
    setRecord,
    user,
    userInfo,
    config,
    setValue,
    clearErrors,
    errors,
    register,
    isEdit,
    showRequiredUpload,
    files,
    setFiles,
    setFinalFiles,
    errorItem,
    setErrorItem,
    dataListAPI,
    setDataListAPI,
    actionSaveLocalStore,
    errorBusinessRef,
    watch,
    control,
    trigger
  } = props;

  const [blockData, setBlockData] = useState({ fields: [] });
  const [openConfirm, setOpenConfirm] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const [options, setOptions] = useState([]);

  useEffect(() => {
    if (errorItem != '') {
      const yOffset = -80;
      let id = config.fields[errorItem];
      if (blockData.fields.includes(id)) {
        let element = document.getElementById(errorItem);
        if (element) {
          const elementPosition =
            element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: elementPosition, behavior: 'smooth' });
        }
        setErrorItem('');
      }
    }
  }, [errorItem]);

  useEffect(() => {
    setBlockData(
      config.groups.find(element => element.code == item.code) || { fields: [] }
    );
  }, [config]);

  const apiCodeGetData = {
    city: item => {
      let tempArr = [];
      if (record.city_id && item.parent_id) {
        dataListAPI.city[record.city_id].childs.forEach(id => {
          tempArr.push(dataListAPI.city[id]);
        });
      }
      if (!item.parent_id) {
        dataListAPI.city[0].childs.forEach(id => {
          tempArr.push(dataListAPI.city[id]);
        });
      }
      setOptions(tempArr);
    }
  };

  return (
    <>
      {blockData.fields.length > 0 ? (
        <BlockItemWrapper>
          <BlockItemContentWrapperSpecial>
            <BlockItemLabelSpecial>
              <label>
                {item.name} {item?.is_required && <span>*</span>}
              </label>
            </BlockItemLabelSpecial>
            {blockData.fields.map(id => {
              return (
                <Fragment key={id}>
                  {
                    {
                      number: (
                        <InputNumber
                          item={config.items[id]}
                          record={record}
                          setRecord={setRecord}
                          register={register}
                          errors={errors}
                          isEdit={isEdit}
                          setValue={setValue}
                        />
                      ),
                      currency: (
                        <InputNumber
                          item={config.items[id]}
                          record={record}
                          setRecord={setRecord}
                          isEdit={isEdit}
                          errors={errors}
                          register={register}
                          setValue={setValue}
                        />
                      ),
                      multicheckbox: (
                        <InputMultiCheckbox
                          item={config.items[id]}
                          record={record}
                          setRecord={setRecord}
                          setValue={setValue}
                          config={config}
                          setOptions={setOptions}
                          options={options}
                          apiCodeGetData={apiCodeGetData}
                          cities={cities}
                          clearErrors={clearErrors}
                          dataListAPI={dataListAPI}
                          errors={errors}
                          register={register}
                          modalLoading={modalLoading}
                          setModalLoading={setModalLoading}
                          isEdit={isEdit}
                        />
                      ),
                      checkbox: (
                        <InputCheckBox
                          item={config.items[id]}
                          register={register}
                          isEdit={isEdit}
                          record={record}
                          setRecord={setRecord}
                        />
                      ),
                      list: (
                        <ListInput
                          item={config.items[id]}
                          record={record}
                          setRecord={setRecord}
                          setValue={setValue}
                          config={config}
                          setOptions={setOptions}
                          options={options}
                          apiCodeGetData={apiCodeGetData}
                          setDataListAPI={setDataListAPI}
                          cities={cities}
                          clearErrors={clearErrors}
                          dataListAPI={dataListAPI}
                          errors={errors}
                          register={register}
                          modalLoading={modalLoading}
                          setModalLoading={setModalLoading}
                          isEdit={isEdit}
                          actionSaveLocalStore={actionSaveLocalStore}
                        />
                      ),
                      text: (
                        <InputText
                          item={config.items[id]}
                          register={register}
                          setValue={setValue}
                          errors={errors}
                          record={record}
                          isEdit={isEdit}
                          setRecord={setRecord}
                        />
                      ),
                      radio: (
                        <InputRadio
                          item={config.items[id]}
                          record={record}
                          setRecord={setRecord}
                          user={user}
                          setValue={setValue}
                          errors={errors}
                          register={register}
                        />
                      ),
                      textarea: (
                        <>
                          {config.items[id]?.name === 'benefits' ||
                          config.items[id]?.name === 'skills' ? (
                            <>
                              {blockData.code == 'job_benefits' ? (
                                <OptionBenefits
                                  isEdit={isEdit}
                                  item={config.items[id]}
                                  register={register}
                                  setValue={setValue}
                                  errors={errors}
                                  record={record}
                                  setRecord={setRecord}
                                  watch={watch}
                                  control={control}
                                  clearErrors={clearErrors}
                                  trigger={trigger}
                                />
                              ) : null}
                            </>
                          ) : (
                            <InputTextArea
                              isEdit={isEdit}
                              item={config.items[id]}
                              register={register}
                              setValue={setValue}
                              errors={errors}
                              record={record}
                              setRecord={setRecord}
                            />
                          )}
                        </>
                      ),
                      text_readonly: (
                        <InputReadOnly
                          item={config.items[id]}
                          register={register}
                          record={record}
                          setRecord={setRecord}
                          setValue={setValue}
                          user={user}
                          isEdit={isEdit}
                          userInfo={userInfo}
                        />
                      ),
                      date: (
                        <InputDate
                          item={config.items[id]}
                          register={register}
                          setValue={setValue}
                          errors={errors}
                          config={config}
                          record={record}
                          setRecord={setRecord}
                          isEdit={isEdit}
                          clearErrors={clearErrors}
                          actionSaveLocalStore={actionSaveLocalStore}
                        />
                      ),
                      upload: (
                        <InputMedia
                          item={config.items[id]}
                          files={files}
                          setFiles={setFiles}
                          setValue={setValue}
                          setOpenConfirm={setOpenConfirm}
                          openConfirm={openConfirm}
                          isEdit={isEdit}
                          showRequiredUpload={showRequiredUpload}
                          setFinalFiles={setFinalFiles}
                          record={record}
                        />
                      ),
                      spin: (
                        <InputSpin
                          item={config.items[id]}
                          register={register}
                          setValue={setValue}
                          errors={errors}
                          config={config}
                          record={record}
                          setRecord={setRecord}
                          isEdit={isEdit}
                          clearErrors={clearErrors}
                          actionSaveLocalStore={actionSaveLocalStore}
                        />
                      ),
                      shortlist: (
                        <InputShortListSpecial
                          item={config.items[id]}
                          record={record}
                          setRecord={setRecord}
                          actionSaveLocalStore={actionSaveLocalStore}
                          isEdit={isEdit}
                          errorBusinessRef={errorBusinessRef}
                        />
                      )
                    }[config.items[id].input_type]
                  }
                </Fragment>
              );
            })}
          </BlockItemContentWrapperSpecial>
        </BlockItemWrapper>
      ) : (
        <LoadingItem>
          <div className="block-spinner" />
        </LoadingItem>
      )}
    </>
  );
};

export default BlockItem;
