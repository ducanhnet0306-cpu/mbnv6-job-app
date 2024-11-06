import { storage } from '@/browser/storage';
import { PageLoader } from '@/components/common';
import { Constant, Resources } from '@/resources';
import { classifiedServices, userServices } from '@/services';
import { compareArr } from '@/utils/common';
import { useRouter } from 'next/router';
import React, {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useState
} from 'react';
import { useForm } from 'react-hook-form';
import { BlockFooter, BlockWrapper, WrapperItem } from './styled';
import BlockItem from './block-item';
import { Button, ButtonVariant } from '@/components/common/form';
import { getCategoryList } from '@/utils/ga';
import ModalPreview from './modal-preview';
import { toast } from 'react-toastify';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { postingServices } from '@/services/posting-service';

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
    actionSaveLocalStore,
    setSaveLocalStore,
    setVerifyBusiness
  } = props;

  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();

  const haveDataConfig = useMemo(
    () => Object.keys(config).length > 0,
    [config]
  );

  // Danh sách input
  const listRender = useMemo(() => config.groups ?? [], [config?.groups]);

  const [showRequiredUpload, setShowRequiredUpload] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [files, setFiles] = useState(record[Constant.posting.images] ?? []);
  const [finalFiles, setFinalFiles] = useState([]);
  const [openPreview, setOpenPreview] = useState(false);
  const [errorItem, setErrorItem] = useState('');
  const [submitType, setSubmitType] = useState('submit');
  const [filterArr, setFilterArr] = useState([]);

  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    reset,
    formState: { errors, isDirty }
  } = useForm({ mode: 'onBlur', defaultValues: {} });

  useEffect(() => {
    reset();
    setShowRequiredUpload(false);
  }, [config, reset]);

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
  }, [finalFiles, setRecord]);

  useEffect(() => {
    if (isDirty && actionSaveLocalStore) {
      actionSaveLocalStore();
    }
  }, [isDirty, actionSaveLocalStore]);

  useEffect(() => {
    if (haveDataConfig) {
      const filterData = config.groups.flatMap(item =>
        item.fields.map(id => config.items[id].name)
      );
      setFilterArr(filterData);
    } else {
      setFiles([]);
    }
  }, [haveDataConfig, config]);

  useEffect(() => {
    const allFilesSuccess = files?.every(
      item => item.status == Constant.upload.image.status.success
    );
    if (files.length > 0 && !compareArr(files, finalFiles) && allFilesSuccess) {
      setFinalFiles(files);
    }
    if (files.length > 0 && showRequiredUpload) {
      setShowRequiredUpload(false);
    }
  }, [files, setFinalFiles, showRequiredUpload]);

  const onSubmit = async () => {
    if (haveDataConfig) {
      if (isCheckBusiness() && submitType == 'submit') {
        if (self.has_business) {
          submitWithData();
        } else {
          onSubmitWithBusiness();
        }
      } else {
        submitWithData();
      }
    }
  };

  const onError = useCallback(
    errors => {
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
    },
    [config?.items, files, filterArr, haveDataConfig]
  );

  const checkConfig = async () => {
    setSubmitType('submit');
  };

  /**
   *  Kiểm tra Loại tin đăng: nếu là Doanh nghiệp thuộc Việc tìm người
   */
  const isCheckBusiness = useCallback(() => {
    return (
      record?.job_business_type === Constant.job_business_type.business.code
    );
  }, [record]);

  const submitWithData = async () => {
    let recordTemp = {
      ...record,
      source_id: Constant.sourceId.vln,
      job_business_type: record?.job_business_type
    };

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

      // xóa thông tin Doanh nghiệp
      if (!!recordTemp[Constant.posting.business_name]) {
        delete recordTemp[Constant.posting.business_name];
      }
      if (!!recordTemp[Constant.posting.business_image]) {
        delete recordTemp[Constant.posting.business_image];
      }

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

  const onSubmitWithBusiness = async () => {
    const image = record?.[Constant.posting.business_image] ?? '';
    const name = record?.[Constant.posting.business_name] ?? '';

    const params = {
      name,
      image
    };

    const res = await postingServices.postBusiness(params);
    if (res.success) {
      const resp = await userServices.getSelf();
      if (resp.success) {
        submitWithData();
        dispatch({
          type: userAction.LOGIN,
          payload: { self: { ...resp.data } }
        });
      }
    } else {
      toast.error(res.error.message);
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
                        actionSaveLocalStore={actionSaveLocalStore}
                        setIsLoading={setIsLoading}
                        setVerifyBusiness={setVerifyBusiness}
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
              detail={record}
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
