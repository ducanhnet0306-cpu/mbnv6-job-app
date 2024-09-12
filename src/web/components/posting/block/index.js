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
import { BlockFooter, BlockWrapper, WrapperItem } from './styled';
import BlockItem from './block-item';
import { Button, ButtonVariant } from '@/components/common/form';
import { getCategoryList } from '@/utils/ga';
import ModalPreview from './modal-preview';
import { useAppContext } from '@/context';

const BlockPosting = props => {
  const {
    record,
    setRecord,
    config,
    cities,
    isEdit,
    categoryConfig,
    user,
    userInfo,
    setActiveBusiness,
    actionSaveLocalStore,
    setSaveLocalStore
  } = props;

  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [showRequiredUpload, setShowRequiredUpload] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [files, setFiles] = useState(record[Constant.posting.images] ?? []);
  const [finalFiles, setFinalFiles] = useState([]);
  const [openPreview, setOpenPreview] = useState(false);
  const [errorItem, setErrorItem] = useState('');

  const [submitType, setSubmitType] = useState('submit');
  const [filterArr, setFilterArr] = useState([]);
  const recordStorage = storage.getCache(Constant.storageKey.posting);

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
    formState: { errors, isDirty }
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
    if (isDirty && actionSaveLocalStore) {
      actionSaveLocalStore();
    }
  }, [isDirty]);

  useEffect(() => {
    if (haveDataConfig) {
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
  }, [haveDataConfig]);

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
        if (self.has_business) {
          submitWithData();
          return;
        }
        await handleSubmitBusiness();
      } else {
        if (
          isCheckBusiness() &&
          refFormBusiness.current &&
          !isEdit &&
          !self?.has_business
        ) {
          const validBusiness = await refFormBusiness.current.isValid();
          if (!validBusiness) {
            refFormBusiness.current.onSubmitBusinessError();
          } else {
            submitWithData();
          }
        } else {
          submitWithData();
        }
      }
    }
  };

  const onError = async errors => {
    // Kiểm tra lỗi: Loại tin đăng: nếu là Doanh nghiệp thuộc Việc tìm người
    if (isCheckBusiness() && refFormBusiness.current) {
      const validBusiness = await refFormBusiness.current.isValid();
      if (!validBusiness) {
        refFormBusiness.current.onSubmitBusinessError();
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

  const checkConfig = async () => {
    setSubmitType('submit');
  };

  const listRender = config.groups ?? [];

  /**
   *  Kiểm tra Loại tin đăng: nếu là Doanh nghiệp thuộc Việc tìm người
   */
  const isCheckBusiness = useCallback(() => {
    return (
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

  const submitWithData = async (hasBusiness, recordStorageBusiness) => {
    let recordTemp = {
      ...record,
      source_id: Constant.sourceId.vln
    };
    // hasBusiness is true: Lấy data từ local store - case chưa có Thông tin doanh nghiệp
    if (hasBusiness && !isEdit) {
      recordTemp = {
        ...recordTemp,
        job_business_type: record?.job_business_type
      };
      if (recordStorageBusiness) {
        recordTemp = {
          ...recordTemp,
          ...recordStorageBusiness,
          job_business_type: record?.job_business_type
        };
      }
    }

    // xóa thông tin Doanh nghiệp
    if (!!recordTemp[Constant.posting.business_name]) {
      delete recordTemp[Constant.posting.business_name];
    }
    if (!!recordTemp[Constant.posting.business_image]) {
      delete recordTemp[Constant.posting.business_image];
    }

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
      setOpenPreview(false);
      setIsLoading(true);
      if (isEdit) {
        let res = await classifiedServices.putClassified(recordTemp);
        if (res.success) {
          toast.success(res.data.message);
          router.push(Resources.pages.manageListing);
        } else {
          setIsLoading(false);
          toast.error(res.error.message);
        }
      } else {
        let user_id = user.id ?? 0;
        recordTemp = {
          ...recordTemp,
          flow_id: Constant.posting_categories.find_job,
          category_id: Constant.posting_categories.category_id,
          subcategory_id: Constant.posting_categories.subcategory_id
        };
        let res = await classifiedServices.postClassified(recordTemp, user_id);
        if (res.success) {
          let result = res.data;
          // Xử lí xóa nháp tin đăng.
          setSaveLocalStore(false);
          storage.removeCache(Constant.storageKey.posting);
          let list_category = getCategoryList(
            categoryConfig,
            recordTemp.subcategory_id
          );
          window.dataLayer = window.dataLayer || [];
          dataLayer.push({
            event: 'post',
            post_name: recordTemp[Constant.posting.title],
            post_id: result.id,
            post_category: list_category[0],
            post_category2: list_category[1] ?? '',
            post_category3: list_category[2] ?? '',
            userId: user.id,
            userType: Constant.ga.user_type[user.user_type_id]
          });
          const buyServiceUrl = Resources.pages.buyService;
          const url = `${buyServiceUrl}#id=${result.id}`;
          router.push(url);
        } else {
          toast.error(res.error.message);
          setIsLoading(false);
        }
      }
    } else {
      if (submitType == 'preview') {
        setOpenPreview(true);
      }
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
                        item={item}
                        key={item.id}
                        cities={cities}
                        record={record}
                        setRecord={setRecord}
                        user={user}
                        userInfo={userInfo}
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
                        setActiveBusiness={setActiveBusiness}
                        refFormBusiness={refFormBusiness}
                        actionSaveLocalStore={actionSaveLocalStore}
                        setIsLoading={setIsLoading}
                        submitWithData={submitWithData}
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
                  <span>{isEdit ? 'Lưu chỉnh sửa' : 'Tiếp tục'}</span>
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
          {openPreview && (
            <ModalPreview
              detail={!isEdit ? recordStorage?.record : record}
              onClose={() => {
                setOpenPreview(false);
                setSubmitType('submit');
              }}
              cityConfig={cities}
              categoryConfig={config}
              postingConfig={config}
              setSubmitType={setSubmitType}
            />
          )}
        </BlockWrapper>
      )}
    </>
  );
};

export default BlockPosting;
