import { useEffect, useState } from 'react';
import { PageContainer, TitlePost } from './styled';
import { useRouter } from 'next/router';
import { useAppContext } from '@/context';
import { getHash } from '@/utils/common';
import { storage } from '@/browser/storage';
import { Constant, Resources } from '@/resources';
import { classifiedServices, userServices } from '@/services';
import { toast } from 'react-toastify';
import { postingServices } from '@/services/posting-service';
import BlockPosting from './block';
import { AccountNavigator } from '../account/style';
import { userAction } from '@/context/actions/user-action';
import dynamic from 'next/dynamic';
import { PageLoader } from '../common/loader';
import { useCommon, UseCommonType } from '@/hooks/use-common';
import { gaPageView } from '@/utils/ga-pageview';
import ProgressBar from '../common/progress-bar/progress-bar';
import { IconContent } from '../common/button/icon/icon-content';

const UpdateName = dynamic(() => import('./customer/update-name'));
const CustomerInfo = dynamic(() => import('./customer'));

const RestorePopup = dynamic(
  () => import('@/components/posting/restore-popup'),
  {
    ssr: false
  }
);

export const DISPLAY_TYPE = {
  default: 0,
  posting: 1,
  customer: 2,
  update_name: 3
};

const PostingLayout = props => {
  const router = useRouter();
  const {
    state: {
      common: {
        isMobile,
        commonData: { cities, categories }
      },
      user: { self, loginInfo }
    },
    dispatch
  } = useAppContext();

  useCommon(UseCommonType.Cities);
  useCommon(UseCommonType.Categories);

  const hashPath = getHash(router.asPath);
  const recordStorage = storage.getCache(Constant.storageKey.posting);

  const [isEdit, setIsEdit] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  // flow user là đại lý,
  const [isAgent, setIsAgent] = useState(false);
  const [user, setUser] = useState(null);
  const [userInfo, setUserInfo] = useState({});
  const [continuePosting, setContinuePosting] = useState(
    recordStorage ? true : false
  );
  const [record, setRecord] = useState({});
  const [displayType, setDisplayType] = useState(DISPLAY_TYPE.default);

  const [config, setConfig] = useState({});
  const [saveLocalStore, setSaveLocalStore] = useState(false);
  const [postByStaff, setPostByStaff] = useState(false);
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (!isEdit && record && saveLocalStore) {
      const tid = setTimeout(() => {
        storage.setCache(Constant.storageKey.posting, {
          record: record
        });
      }, 1000);
      return () => clearTimeout(tid);
    }
  }, [record, saveLocalStore]);

  useEffect(() => {
    getListingConfig();
    getSelf();
  }, []);

  useEffect(() => {
    // lấy thông tin Tin đăng
    if (hashPath.id) {
      editClassifiedFunc();
    }
  }, [hashPath.id]);

  useEffect(() => {
    if (hashPath.user_id) {
      getUser(hashPath.user_id);
      getLoginInfo(hashPath.user_id);
    }
  }, [hashPath.user_id]);

  useEffect(() => {
    if (!self) return;
    gaPageView(hashPath.id ? 'Post-Edit' : 'Post', null, self);
  }, [self]);

  useEffect(() => {
    if (!hashPath.user_id) {
      setUserInfo({ ...loginInfo });
    }
  }, [loginInfo]);

  useEffect(() => {
    if (!hashPath.user_id && self.id) {
      setUser(self);
    }

    if (hashPath.user_id && self.id > 0 && self.is_cpanel) {
      setPostByStaff(true);
    }

    // Kiểm tra luồng đăng hộ nếu không phải là nhân viên thì không cho phép đăng hộ.
    //is_anonymous flow đi từ MBN -> pass
    if (hashPath.user_id && self.id && !self.is_cpanel) {
      if (!('is_anonymous' in hashPath)) {
        toast.error(Resources.auth.forbidden);
        setTimeout(() => {
          router.push(Resources.pages.manageListing);
        }, 200);
      }
    }
  }, [self]);

  useEffect(() => {
    if (user && Object.keys(user).length > 0 && !hashPath.id) {
      setIsLoading(false);
      // flow user là đại lý
      setIsAgent(user.is_agent);
      if (!user.full_name || !user.phone) {
        // flow cập nhật thông tin user
        changeDisplayType(false, DISPLAY_TYPE.update_name);
        return;
      }
      if ('is_anonymous' in hashPath) {
        const isAnonymous = hashPath.is_anonymous === 'true';
        setTimeout(() => {
          changeDisplayType(
            isAnonymous,
            isAnonymous ? DISPLAY_TYPE.customer : DISPLAY_TYPE.posting
          );
        }, 100);
      } else {
        if (!user.is_agent) {
          // Nếu flow user là Đại lý cần kiểm tra: !user.is_agent
          changeDisplayType(false, DISPLAY_TYPE.posting);
        }
      }
    }
  }, [user]);

  // for group job_contact
  useEffect(() => {
    if (!record[Constant.posting.anonymous] && !isEdit) {
      let recordTemp = { ...record };
      if (user !== null && user.full_name !== undefined) {
        recordTemp[Constant.posting.name] = user.full_name ?? user.phone;
      }
      if (userInfo !== null && userInfo.default_phone != undefined) {
        if (record.phone === undefined || record.phone === '') {
          recordTemp[Constant.posting.phone] = userInfo.default_phone ?? '';
        }
      }
      setRecord(recordTemp);
    }
  }, [user, userInfo, isEdit]);

  const onBack = () => {
    if (isMobile) {
      router.push(Resources.pages.employer);
    } else {
      router.push(Resources.pages.candidates);
    }
  };

  const getListingConfig = async () => {
    setIsLoading(true);
    const resp = await postingServices.getJobPostings();
    if (resp.success && resp.data) {
      setConfig(resp.data);
    }
    setIsLoading(false);
  };

  const getLoginInfo = async id => {
    let resp = await userServices.getLoginInfo(id);
    if (resp.success) {
      setUserInfo({ ...resp.data });
    }
  };

  const editClassifiedFunc = async () => {
    setIsEdit(true);
    setIsLoading(true);
    const res = await classifiedServices.getEdit({ id: parseInt(hashPath.id) });
    if (res.success) {
      let result = res.data;
      if (result[Constant.posting.images]) {
        result[Constant.posting.images].forEach(item => {
          item['status'] = Constant.upload.image.status.success;
        });
      }

      if (!result?.is_company) {
        result[Constant.posting.job_business_type] =
          Constant.job_business_type.personal.code;
      } else {
        result[Constant.posting.job_business_type] =
          Constant.job_business_type.business.code;
      }
      setRecord(result);
      setDisplayType(DISPLAY_TYPE.posting);
      if (result?.user_id !== self.id) {
        getUser(result.user_id);
        getLoginInfo(result.user_id);
      }
    } else {
      toast.error(res.error.message);
      router.push(Resources.pages.manageListing);
    }
    setIsLoading(false);
  };

  const changeDisplayType = (is_anonymous, id) => {
    setDisplayType(id);
    setRecord(prev => ({
      ...prev,
      [Constant.posting.anonymous]: is_anonymous
    }));
  };

  const getUser = async id => {
    let resp = await userServices.getUser(id);
    if (resp && resp.success) {
      setUser({ ...resp.data, is_staff: true });
    }
  };

  const actionSaveLocalStore = () => !saveLocalStore && setSaveLocalStore(true);

  // Get thông tin user
  const getSelf = async () => {
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });
    }
  };

  return (
    <>
      <AccountNavigator
        title="Đăng tin tuyển dụng"
        btnLeft={false}
        btnRight={false}
        onPrev={onBack}
      />

      {hashPath.show_progress_bar || !isEdit ? (
        <>
          <ProgressBar currentStep={step} />
        </>
      ) : null}

      {isLoading && <PageLoader />}
      {config?.groups?.length > 0 && (
        <PageContainer
          styledCss={`${
            !isEdit &&
            isAgent &&
            (displayType === DISPLAY_TYPE.default ||
              displayType === DISPLAY_TYPE.customer)
              ? 'margin: 24px auto;'
              : ''
          }`}
        >
          {!isMobile && isEdit && (
            <TitlePost>
              <h3> Đăng tin tuyển dụng</h3>
            </TitlePost>
          )}
          <>
            {continuePosting && !isEdit ? (
              <>
                <RestorePopup
                  setIsLoading={setIsLoading}
                  setRecord={setRecord}
                  setDisplayType={setDisplayType}
                  setContinuePosting={setContinuePosting}
                  postByStaff={postByStaff}
                  user={user}
                  isAgent={isAgent}
                />
              </>
            ) : (
              <>
                {/* flow user là đại lý */}
                {!isEdit && isAgent && displayType == DISPLAY_TYPE.default ? (
                  <>
                    <div className="w-full max-lg:h-[calc(100vh-130px)] m-auto flex justify-center items-center max-lg:items-start mb-[200px] max-lg:m-0 max-lg:mt-4 max-lg:bg-[--state-white] ">
                      <div className="flex flex-col w-[480px] gap-6 max-lg:gap-4 max-lg:px-3 max-lg:py-4">
                        <h4 className="text-center max-lg:text-left  text-[28px] max-lg:text-[15px] leading-[42px] max-lg:leading-[22.5px] text-[#000] font-bold">
                          Chọn hình thức đăng tin
                        </h4>

                        <div className="w-full flex flex-col gap-6 max-lg:gap-4">
                          {[
                            {
                              value: DISPLAY_TYPE.posting,
                              label: 'Đăng tin cho tôi',
                              isAnonymous: false
                            },
                            {
                              value: DISPLAY_TYPE.customer,
                              label: 'Đăng tin cho khách',
                              isAnonymous: true
                            }
                          ].map(option => {
                            const isSelected = displayType === option.value;

                            return (
                              <div
                                key={option.value}
                                className={`shadow-[0_1px_4px_0_rgba(0,83,125,0.16)] bg-[--state-white] w-full flex flex-row items-center justify-between px-[32px] py-[38px] max-lg:py-[28px] rounded-2xl border cursor-pointer  group/option
                              ${
                                isSelected
                                  ? 'border-[--default]'
                                  : 'border-[--cement-light]'
                              }`}
                                onClick={() =>
                                  changeDisplayType(
                                    option.isAnonymous,
                                    option.value
                                  )
                                }
                              >
                                <div className="flex flex-row items-center gap-2">
                                  <div
                                    className={` bg-[--state-white] relative w-6 h-6 flex items-center justify-center rounded-full border border-solid group-hover/option:border-[--default]
                             ${
                               isSelected
                                 ? 'border-[--default]'
                                 : 'border-[--cement-light]'
                             }
                                `}
                                  >
                                    {isSelected && (
                                      <span className="w-3 h-3 rounded-full bg-[--default]" />
                                    )}
                                  </div>
                                  <span className="text-base leading-[22px] font-bold text-[#000]">
                                    {option.label}
                                  </span>
                                </div>
                                <IconContent
                                  icon="/icons/20/arrow-black-left.svg"
                                  className="rotate-180"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
                {
                  {
                    [DISPLAY_TYPE.posting]: (
                      <BlockPosting
                        record={record}
                        setRecord={setRecord}
                        config={config}
                        cities={cities}
                        isEdit={isEdit}
                        categoryConfig={categories}
                        user={user}
                        userInfo={userInfo}
                        actionSaveLocalStore={actionSaveLocalStore}
                        setSaveLocalStore={setSaveLocalStore}
                        isLoading={isLoading}
                        setIsLoading={setIsLoading}
                        hashPath={hashPath}
                        setUser={setUser}
                      />
                    ),

                    [DISPLAY_TYPE.customer]: (
                      <CustomerInfo
                        record={record}
                        setRecord={setRecord}
                        setDisplayType={setDisplayType}
                      />
                    ),
                    [DISPLAY_TYPE.update_name]: <UpdateName user={user} />
                  }[displayType]
                }
              </>
            )}
          </>
        </PageContainer>
      )}
    </>
  );
};

export default PostingLayout;
