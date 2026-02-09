import { storage } from '@/browser/storage';
import { Constant, Resources } from '@/resources';
import { classifiedServices } from '@/services';
import { compareArr } from '@/utils/common';
import { useRouter } from 'next/router';
import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState
} from 'react';
import { useForm } from 'react-hook-form';
import { BlockFooter, BlockWrapper, WrapperItem } from './styled';
import BlockItem from './block-item';
import { Button } from '@/components/common/form';
import { gaPostItemEvent } from '@/utils/ga';
import { toast } from 'react-toastify';
import dynamic from 'next/dynamic';

const ModalPreview = dynamic(() => import('./modal-preview'));

const itemGroupBenefits = {
  id: 22,
  code: 'job_benefits',
  name: 'Đãi ngộ',
  step: 2,
  auto_next: false,
  site_id: 3,
  fields: [1128]
};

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
    watch,
    control,
    trigger,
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
          gaPostItemEvent('edit_job', categoryConfig, recordTemp, null, user);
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
          window.dataLayer = window.dataLayer || [];
          recordTemp.id = result.id;
          recordTemp.user_id = user.is_staff ? user.id : self.id;
          gaPostItemEvent('new_job', categoryConfig, recordTemp, null, user);
          const buyServiceUrl = Resources.pages.buyService;
          const url = `${buyServiceUrl}#id=${result.id}&show_progress_bar=true`;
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

  const getConfigData = useMemo(() => {
    const groupCurrent = config.groups;
    const groupLast = config.groups.pop();
    const configData = {
      ...config,
      groups: [...groupCurrent, itemGroupBenefits, groupLast]
    };
    console.log('configData >>', configData);
    return configData;
  }, [config]);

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
              {getConfigData.groups.map(item => {
                return (
                  <Fragment key={item.id}>
                    <BlockItem
                      config={getConfigData}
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
                      watch={watch}
                      control={control}
                      trigger={trigger}
                    />
                  </Fragment>
                );
              })}
            </div>
            <BlockFooter>
              <Button
                variant={'outline'}
                type="submit"
                onClick={() => setSubmitType('preview')}
              >
                Xem trước
              </Button>
              <Button variant={'solidBlue'} type="submit" onClick={checkConfig}>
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
