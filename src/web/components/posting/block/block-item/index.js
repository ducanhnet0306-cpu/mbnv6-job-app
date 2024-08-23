import React, { Fragment, useEffect, useState } from 'react';
import {
  BlockItemContentWrapperSpecial,
  BlockItemLabel,
  BlockItemLabelSpecial,
  BlockItemWrapper
} from './styled';
import { Constant } from '@/resources';
import { validationsPostingsBlock } from '@/utils/validation';
import {
  InputDate,
  InputMedia,
  InputNumber,
  InputRadio,
  InputReadOnly,
  InputShortListSpecial,
  InputSpin,
  InputText,
  InputTextArea,
  ListInput
} from './input';

const BlockItem = props => {
  const {
    item,
    collapse,
    cities,
    record,
    setRecord,
    user,
    userInfo,
    getConfigByFlowID,
    config,
    setConfig,
    setValue,
    clearErrors,
    errors,
    register,
    categoryConfig,
    isEdit,
    showRequiredUpload,
    files,
    setFiles,
    setFinalFiles,
    errorItem,
    setErrorItem,
    dataListAPI,
    setDataListAPI,
    configError,
    setActiveBusiness,
    refFormBusiness
  } = props;

  const [expanded, setExpanded] = useState(collapse);
  const [pos, setPos] = useState(1);
  const [blockData, setBlockData] = useState({ fields: [] });
  const [openConfirm, setOpenConfirm] = useState(false);
  const [disableBtn, setDisableBtn] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const [options, setOptions] = useState([]);
  const [blockFinish, setBLockFinish] = useState(false);
  const [uploadFor, setUploadFor] = useState(null);
  const haveDataConfig = Object.keys(config).length > 0;

  useEffect(() => {
    console.log('config >>', config);
  }, [config]);
  useEffect(() => {
    console.log('haveDataConfig >>', haveDataConfig);
  }, [haveDataConfig]);

  useEffect(() => {
    if (errorItem != '') {
      let id = config.fields[errorItem];
      if (blockData.fields.includes(id)) {
        setExpanded(true);
        const yOffset = -80;
        let element = document.getElementById(errorItem);
        if (element) {
          const y =
            element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
        setErrorItem('');
      }
    }
  }, [errorItem]);

  useEffect(() => {
    setExpanded(haveDataConfig ? true : collapse);
    setBlockData(
      haveDataConfig
        ? config.groups.find(element => element.code == item.code)
        : { fields: [] }
    );
  }, [haveDataConfig]);

  const checkFinish = () => {
    if (haveDataConfig) {
      if (item.code != Constant.filters.code.category && blockData.fields) {
        let listRequired = blockData.fields.filter(
          id => config.items[id].is_required
        );
        let bool = true;
        for (const element of listRequired) {
          let item = config.items[element];
          if (
            !record[item.name] ||
            record[item.name] == '' ||
            record[item.name] == 0 ||
            !validationsPostingsBlock(item, record[item.name])
          ) {
            bool = false;
            break;
          }
        }
        return bool;
      } else {
        return true;
      }
    }
    return false;
  };

  useEffect(() => {
    setBLockFinish(checkFinish());
  }, [record]);

  const updateAPiList = (name, res) => {
    let dataListAPITemp = { ...dataListAPI };
    dataListAPITemp[name] = res;
    setDataListAPI(dataListAPITemp);
  };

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
    },
    ward: async () => {
      const district_id = record[Constant.filters.field.district];
      if (district_id) {
        setModalLoading(true);
        const res = await locationApi.getWard({ district_id: district_id });
        if (res.success) {
          updateAPiList(Constant.filters.code.ward, res.response);
          setOptions(res.response);
        }
        setModalLoading(false);
      }
    },
    street: async () => {
      const district_id = record[Constant.filters.field.district];
      if (district_id) {
        setModalLoading(true);
        const res = await locationApi.getStreet({ district_id: district_id });
        if (res.success) {
          updateAPiList(Constant.filters.code.street, res.response);
          setOptions(res.response);
        }
        setModalLoading(false);
      }
    },
    project: async () => {
      const district_id = record[Constant.filters.field.district];
      if (district_id) {
        setModalLoading(true);
        const res = await ProjectApi.getList({ district_id: district_id });
        if (res.success) {
          updateAPiList(Constant.filters.code.project, res.response);
          setOptions(res.response);
        }
        setModalLoading(false);
      }
    },
    category: async () => {
      const property_type = record[Constant.filters.field.property_type];
      if (property_type) {
        let data = [];
        if (categoryConfig[property_type]?.childs) {
          categoryConfig[property_type].childs.forEach(id => {
            data.push(categoryConfig[id]);
          });
        }
        setOptions(data);
        let dataListAPITemp = { ...dataListAPI };
        dataListAPITemp[Constant.filters.code.category] = categoryConfig;
        setDataListAPI(dataListAPITemp);
      }
    },
    brand: async () => {
      const brand_id = record[Constant.filters.field.brand];
      if (brand_id) {
        setModalLoading(true);
        const res = await BrandApi.getList({ id: brand_id });
        if (res.success) {
          updateAPiList(Constant.filters.code.brand, res.response);
          setOptions(res.response);
        }
        setModalLoading(false);
      }
    }
  };

  useEffect(() => {
    console.log('blockData >>', blockData);
  }, [blockData]);

  // if (item.auto_next) return null;

  return (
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
                  // currency: (
                  //   <InputNumber
                  //     item={config.items[id]}
                  //     record={record}
                  //     setRecord={setRecord}
                  //     isEdit={isEdit}
                  //     errors={errors}
                  //     register={register}
                  //     setValue={setValue}
                  //   />
                  // ),
                  // multicheckbox: (
                  //   <InputMultiCheckbox
                  //     item={config.items[id]}
                  //     record={record}
                  //     setRecord={setRecord}
                  //     setValue={setValue}
                  //     config={config}
                  //     setOptions={setOptions}
                  //     options={options}
                  //     apiCodeGetData={apiCodeGetData}
                  //     cities={cities}
                  //     clearErrors={clearErrors}
                  //     dataListAPI={dataListAPI}
                  //     errors={errors}
                  //     register={register}
                  //     modalLoading={modalLoading}
                  //     setModalLoading={setModalLoading}
                  //     isEdit={isEdit}
                  //   />
                  // ),
                  // checkbox: (
                  //   <InputCheckBox
                  //     item={config.items[id]}
                  //     register={register}
                  //     isEdit={isEdit}
                  //     record={record}
                  //     setRecord={setRecord}
                  //   />
                  // ),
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
                    />
                  ),
                  textarea: (
                    <InputTextArea
                      isEdit={isEdit}
                      item={config.items[id]}
                      register={register}
                      setValue={setValue}
                      errors={errors}
                      record={record}
                      setRecord={setRecord}
                    />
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
                      disableBtn={disableBtn}
                      setDisableBtn={setDisableBtn}
                      isEdit={isEdit}
                      showRequiredUpload={showRequiredUpload}
                      setFinalFiles={setFinalFiles}
                      uploadFor={uploadFor}
                      setUploadFor={setUploadFor}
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
                    />
                  ),
                  shortlist: (
                    <InputShortListSpecial
                      item={config.items[id]}
                      record={record}
                      setRecord={setRecord}
                      setActiveBusiness={setActiveBusiness}
                      refFormBusiness={refFormBusiness}
                    />
                  )
                }[config.items[id].input_type]
              }
            </Fragment>
          );
        })}
      </BlockItemContentWrapperSpecial>
    </BlockItemWrapper>
  );
};

export default BlockItem;
