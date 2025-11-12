import { storage } from '@/browser/storage';
import { Constant, Resources } from '@/resources';
import { classifiedServices } from '@/services';
import { compareArr } from '@/utils/common';
import { useRouter } from 'next/router';
import {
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
import { toast } from 'react-toastify';
import dynamic from 'next/dynamic';

const ModalPreview = dynamic(() => import('./modal-preview'));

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
    setIsLoading
  } = props;

  const [showRequiredUpload, setShowRequiredUpload] = useState(false);
  const [files, setFiles] = useState(record[Constant.posting.images] ?? []);
  const [finalFiles, setFinalFiles] = useState([]);
  const [openPreview, setOpenPreview] = useState(false);
  const [errorItem, setErrorItem] = useState('');
  const [submitType, setSubmitType] = useState('submit');
  const [filterArr, setFilterArr] = useState([]);
  const errorBusinessRef = useRef(null);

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
    const filterData = config.groups.flatMap(item =>
      item.fields.map(id => config.items[id].name)
    );
    setFilterArr(filterData);
  }, [config]);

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
    submitWithData();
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
      let item = data[0];
      setErrorItem(item);
    },
    [config?.items, files, filterArr]
  );

  const checkConfig = async () => {
    setSubmitType('submit');
  };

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

    const errorWithBusiness = checkInfoBusiness();

    if (submitType == 'submit' && !errorWithBusiness) {
      setOpenPreview(false);
      setIsLoading(true);

      if (isEdit) {
        let res = await classifiedServices.putClassified(recordTemp);
        if (res.success) {
          toast.success(res.data.message);
          dataLayer.push({
            event: 'edit_post',
            user_id: user?.id ?? null,
            post_id: recordTemp?.id ?? null,
            title: recordTemp[Constant.posting.title] ?? null,
            jobtype_id: recordTemp?.job_types[0] ?? null,
            city_id: recordTemp?.city_id ?? null,
            ward_id: recordTemp?.ward_id ?? null
          });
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
            user_id: user?.id ?? null,
            post_id: result?.id ?? null,
            title: recordTemp[Constant.posting.title] ?? null,
            jobtype_id: recordTemp?.job_types[0] ?? null,
            city_id: recordTemp?.city_id ?? null,
            ward_id: recordTemp?.ward_id ?? null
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
      if (submitType == 'preview' && !errorWithBusiness) {
        setOpenPreview(true);
      }
    }
  };

  const checkInfoBusiness = () => {
    return filterArr.includes(Constant.posting.job_business_type)
      ? errorBusinessRef.current.setError()?.isErrorBusiness || false
      : false;
  };

  return (
    <>
      <BlockWrapper>
        <WrapperItem>
          <form
            onSubmit={handleSubmit(onSubmit, onError)}
            id="my-form"
            autoComplete="off"
          >
            <div className="input-wrapper">
              {config.groups.map(item => {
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
                      errorBusinessRef={errorBusinessRef}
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
            postingConfig={config}
            setSubmitType={setSubmitType}
          />
        )}
      </BlockWrapper>
    </>
  );
};

export default BlockPosting;
