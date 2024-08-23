import { storage } from '@/browser/storage';
import { PageLoader } from '@/components/common';
import { Constant, Resources } from '@/resources';
import { classifiedServices } from '@/services';
import { compareArr } from '@/utils/common';
import { useRouter } from 'next/router';
import React, {
  Fragment,
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState
} from 'react';
import { useForm } from 'react-hook-form';
import {
  BlockFooter,
  BlockTitle,
  BlockWrapper,
  ButtonPreview,
  ButtonSubmit,
  WrapperItem
} from './styled';
import BlockItem from './block-item';
import { Button, ButtonVariant } from '@/components/common/form';

const BlockPosting = props => {
  const {
    record,
    setRecord,
    config,
    setConfig,
    getConfigByFlowID,
    cities,
    isEdit,
    categoryConfig,
    user,
    userInfo,
    setActiveBusiness
  } = props;

  const [showRequiredUpload, setShowRequiredUpload] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [files, setFiles] = useState(record[Constant.posting.images] ?? []);
  const [finalFiles, setFinalFiles] = useState([]);
  const [active, setActive] = useState(false);
  const [errorItem, setErrorItem] = useState('');
  const [configError, setConfigError] = useState(false);
  const [submitType, setSubmitType] = useState('submit');
  const [filterArr, setFilterArr] = useState([]);

  /**
   * handle form:  Loại tin đăng  là Doanh nghiệp thuộc Việc tìm người
   */
  const refFormBusiness = useRef(null);

  const haveDataConfig = Object.keys(config).length > 0;
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    reset,
    formState: { errors }
  } = useForm({ mode: 'onBlur' });

  useEffect(() => {
    reset();
    setShowRequiredUpload(false);
  }, [config]);

  const [dataListAPI, setDataListAPI] = useReducer(
    (state, newState) => ({ ...state, ...newState }),
    {
      city: { ...cities }
    }
  );

  useEffect(() => {
    let temp = { ...record };
    if (finalFiles.length > 0) {
      temp['images'] = finalFiles;
    } else {
      delete temp['images'];
    }
    setRecord(temp);
  }, [finalFiles]);

  useEffect(() => {
    if (haveDataConfig) {
      setConfigError(false);
      let filterData = [];
      config.groups.forEach(item => {
        item.fields.forEach(id => {
          filterData.push(config.items[id].name);
        });
      });
      setFilterArr(filterData);
    } else {
      setFiles([]);
    }
  }, [haveDataConfig, configError]);

  useEffect(() => {
    if (
      files.length > 0 &&
      !compareArr(files, finalFiles) &&
      files.every(item => item.status == Constant.upload.image.status.success)
    ) {
      setFinalFiles(files);
    }
    if (files.length > 0 && showRequiredUpload) {
      setShowRequiredUpload(false);
    }
  }, [files]);

  const onSubmit = async () => {
    if (haveDataConfig) {
      if (isCheckBusiness() && submitType == 'submit') {
        await handleSubmitBusiness();
        if (
          refFormBusiness?.current &&
          refFormBusiness?.current?.isSubmitBusiness()
        ) {
          submitWithData();
        }
      } else {
        submitWithData();
      }
    }
  };

  const onError = async errors => {
    // Kiểm tra lỗi: Loại tin đăng: nếu là Doanh nghiệp thuộc Việc tìm người
    if (isCheckBusiness() && refFormBusiness.current) {
      const validBusiness = await refFormBusiness.current.isValid();
      if (!validBusiness) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    let mediaItem = Object.keys(config.items).find(
      ele => config.items[ele].name == Constant.posting.images
    );
    if (config.items[mediaItem].is_required && files.length == 0) {
      setShowRequiredUpload(true);
    }
    let data = filterArr.filter(name =>
      Object.keys(errors).find(errorName => name == errorName)
    );
    if (haveDataConfig) {
      let item = data[0];
      setErrorItem(item);
    }
  };

  const checkConfig = () => {
    setSubmitType('submit');
    if (!haveDataConfig) {
      setConfigError(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const onPress = () => {
    router.push(Resources.pages.manageListing);
  };

  const listRender = config.groups ?? [];

  /**
   *  Kiểm tra Loại tin đăng: nếu là Doanh nghiệp thuộc Việc tìm người
   */
  const isCheckBusiness = useCallback(() => {
    return (
      record?.flow_id === Constant.subcategory_id.find_job &&
      record?.job_business_type === Constant.job_business_type.business.code
    );
  }, [record]);

  /**
   * Submit form: User chưa có Thông tin doanh nghiệp thuộc  Việc tìm người
   */
  const handleSubmitBusiness = async () => {
    if (isCheckBusiness() && !self?.has_business && refFormBusiness.current) {
      await refFormBusiness.current.onSubmitBusiness();
    }
  };

  const submitWithData = async () => {
    let recordTemp = { ...record, source_id: Constant.source_id };

    let mediaItem = Object.keys(config.items).find(
      ele => config.items[ele].name == Constant.posting.images
    );
    if (config.items[mediaItem].is_required && files.length == 0) {
      setShowRequiredUpload(true);
      let element = document.getElementById(Constant.posting.images);
      element.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (submitType == 'submit') {
      setActive(false);
      setIsLoading(true);
      if (isEdit) {
        let res = await classifiedServices.putClassified(recordTemp);
        if (res.success) {
          toast.success(res.response.message);
          router.push(Resources.pages.manageListing);
        } else {
          setIsLoading(false);
          toast.error(res.error.message);
        }
      } else {
        let user_id = user.is_staff ? user.id : 0;
        let res = await classifiedServices.putClassified(recordTemp, user_id);
        if (res.success) {
          let result = res.data;
          storage.removeCache(Constant.posting_classified.key);
          let list_category = getCategoryList(
            categoryConfig,
            record.property_type ?? record.subcategory_id
          );
          window.dataLayer = window.dataLayer || [];
          dataLayer.push({
            event: 'post',
            post_name: record[Constant.posting.title],
            post_id: result.id,
            post_category: list_category[0],
            post_category2: list_category[1] ?? '',
            post_category3: list_category[2] ?? '',
            userId: user.id,
            userType: Constant.ga.user_type[user.user_type_id]
          });

          const buyServiceUrl =
            recordTemp.subcategory_id === Constant.jobId
              ? Resources.pages.buyJobService
              : Resources.pages.buyService;
          const url = `${buyServiceUrl}#classified_id=${result.id}`;
          router.push(url);
        } else {
          setIsLoading(false);
          toast.error(res.error.message);
        }
      }
    }

    if (submitType == 'preview') {
      setActive(true);
    }
  };

  return (
    <>
      {isLoading && <PageLoader />}
      {listRender?.length > 0 && (
        <BlockWrapper>
          <WrapperItem>
            <form
              onSubmit={handleSubmit(onSubmit, onError)}
              id="my-form"
              autoComplete="off"
            >
              <div className="input-wrapper">
                {listRender.map(item => {
                  return (
                    <Fragment key={item.id}>
                      <BlockItem
                        config={config}
                        setConfig={setConfig}
                        item={item}
                        key={item.id}
                        cities={cities}
                        collapse={item.code == 'category'}
                        record={record}
                        setRecord={setRecord}
                        user={user}
                        userInfo={userInfo}
                        getConfigByFlowID={getConfigByFlowID}
                        setValue={setValue}
                        clearErrors={clearErrors}
                        categoryConfig={categoryConfig}
                        errors={errors}
                        register={register}
                        isEdit={isEdit}
                        showRequiredUpload={showRequiredUpload}
                        files={files}
                        setFiles={setFiles}
                        setFinalFiles={setFinalFiles}
                        errorItem={errorItem}
                        setErrorItem={setErrorItem}
                        dataListAPI={dataListAPI}
                        setDataListAPI={setDataListAPI}
                        configError={configError}
                        setActiveBusiness={setActiveBusiness}
                        refFormBusiness={refFormBusiness}
                      />
                    </Fragment>
                  );
                })}
              </div>
              <BlockFooter>
                <Button
                  variant={ButtonVariant.outline}
                  type="submit"
                  onClick={() => setSubmitType('preview')}
                >
                  Xem trước
                </Button>
                <Button
                  variant={ButtonVariant.solidBlue}
                  type="submit"
                  onClick={checkConfig}
                >
                  <span>Tiếp tục</span>
                  <img
                    alt=""
                    src="/icons/arrow-right-white.svg"
                    width={20}
                    height={20}
                  />
                </Button>
              </BlockFooter>
            </form>
          </WrapperItem>
          {/* {active && (
          <ModalPreview
            record={record}
            setRecord={setRecord}
            cities={cities}
            categoryConfig={categoryConfig}
            active={active}
            setActive={setActive}
            dataListAPI={dataListAPI}
            config={config}
            files={files}
          />
        )} */}
        </BlockWrapper>
      )}
    </>
  );
};

export default BlockPosting;
