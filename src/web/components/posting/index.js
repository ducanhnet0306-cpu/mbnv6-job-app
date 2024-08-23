import React, { useEffect, useState } from 'react';
import { PageContainer, TitlePost } from './styled';
import { useRouter } from 'next/router';
import { useAppContext } from '@/context';
import { getHash } from '@/utils/common';
import { storage } from '@/browser/storage';
import { Constant, Resources } from '@/resources';
import { userServices } from '@/services';
import { toast } from 'react-toastify';
import { postingServices } from '@/services/posting-service';
import BlockPosting from './block';

import { PageLoader } from '../common';
import ModalContinue from './modal-continue';
import UpdateName from './customer/update-name';
import { AccountNavigator } from '../account/style';
import ModalBusiness from './modal-business';
import { userAction } from '@/context/actions/user-action';

const DISPLAY_TYPE = {
  default: 0,
  posting: 1,
  customer: 2,
  name: 3
};

const PostingLayout = props => {
  const { cities } = props;
  const router = useRouter();
  const {
    state: {
      common: { isMobile },
      user: { authorized, self, loginInfo }
    },
    dispatch
  } = useAppContext();

  const hashPath = getHash(router.asPath);
  const recordStorage = storage.getCache(Constant.posting_classified.key);
  const categoryConfig = {};
  /* Editing */

  const [isEdit, setIsEdit] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isAgent, setIsAgent] = useState(false);
  const [user, setUser] = useState(null);
  const [userInfo, setUserInfo] = useState({});
  const [continuePosting, setContinuePosting] = useState(
    recordStorage ? true : false
  );
  const [record, setRecord] = useState({});
  const [type, setType] = useState(DISPLAY_TYPE.default);
  const [config, setConfig] = useState({});
  const [timerSave, setTimterSave] = useState(null);
  const [activeBusiness, setActiveBusiness] = useState(false);

  // get list input
  useEffect(() => {
    getListingConfig();
  }, []);

  useEffect(() => {
    if (!!self?.id) {
      getUserLoginInfo(self.id);
    }
  }, [self]);

  useEffect(() => {
    if (!isEdit && record.flow_id) {
      clearTimeout(timerSave);
      setTimterSave(
        setTimeout(() => {
          storage.setCache(Constant.posting_classified.key, {
            record: record
          });
        }, 1000)
      );
    }
  }, [record]);

  // for group job_contact
  useEffect(() => {
    if (!record[Constant.posting.anonymous]) {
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
  }, [user, userInfo]);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'PageView',
      pageType: hashPath.id ? 'edit_post' : 'Post',
      pagePlatform: 'Web'
    });
    if (hashPath.id) {
      editClassifiedFunc();
    }

    if (hashPath.user_id) {
      getUser(hashPath.user_id);
      getLoginInfo(hashPath.user_id);
    }
  }, []);

  useEffect(() => {
    if (!hashPath.user_id) {
      setUserInfo({ ...loginInfo });
    }
  }, [loginInfo]);

  useEffect(() => {
    if (!hashPath.user_id && self.id) {
      setUser(self);
    }

    // Kiểm tra luồng đăng hộ nếu không phải là nhân viên thì không cho phép đăng hộ.
    if (hashPath.user_id && self.id && !self.is_cpanel) {
      toast.error(Resources.auth.forbidden);
      router.push(Resources.pages.manageListing);
    }
  }, [self]);

  useEffect(() => {
    if (user && Object.keys(user).length > 0 && !hashPath.id) {
      setIsLoading(false);
      setIsAgent(user.is_agent);
      if (!user.full_name || !user.phone) {
        changeType(false, DISPLAY_TYPE.name);
      } else if (!user.is_agent) {
        changeType(false, DISPLAY_TYPE.posting);
      }
    }
  }, [user]);

  const getUserLoginInfo = async () => {
    let resp = await userServices.getLoginInfo(self.id);
    if (resp && resp.success) {
      dispatch({
        type: userAction.SET_LOGIN_INFO,
        payload: { loginInfo: { ...resp.data } }
      });
    }
  };
  const editClassifiedFunc = async () => {
    setIsEdit(true);
    const res = await classifiedApi.getEdit({ id: parseInt(hashPath.id) });
    if (res.success) {
      let result = res.response;
      if (result[Constant.posting.images]) {
        result[Constant.posting.images].forEach(item => {
          item['status'] = Constant.upload.image.status.success;
        });
      }
      setRecord(result);
      let resp = await PostingApi.getConfig({ id: result.flow_id });
      if (resp.success) {
        let result = resp.response;
        setConfig(result);
      } else {
        toast.error(resp.response.message);
      }
      setType(DISPLAY_TYPE.posting);
    } else {
      toast.error(res.response.message);
      router.push(Resources.pages.manageListing);
    }
    setIsLoading(false);
  };

  const getUser = async id => {
    let resp = await userApi.getUser(id);
    if (resp && resp.success) {
      setUser({ ...resp.response, is_staff: true });
    } else {
      setIsLoading(false);
    }
  };

  const getLoginInfo = async id => {
    let resp = await userApi.getLoginInfo(id);
    if (resp && resp.success) {
      setUserInfo({ ...resp.response });
    }
  };

  /* Posting */

  const getConfigByFlowID = async (id, recordDefault) => {
    // let listSave = ['category_id', 'subcategory_id'];
    // setIsLoading(true);
    // const resp = await postingServices.getJobPostings();
    // if (resp.success) {
    //   let result = resp.data;
    //   setConfig(result);
    //   let recordTemp = {};
    //   recordTemp.flow_id = id;
    //   recordTemp[Constant.posting.anonymous] =
    //     record[Constant.posting.anonymous];
    //   recordTemp[Constant.posting.name] = record[Constant.posting.name];
    //   recordTemp[Constant.posting.phone] = record[Constant.posting.phone];
    //   listSave.forEach(element => {
    //     recordTemp[element] = record[element];
    //   });
    //   recordTemp.job_business_type = Constant.job_business_type.business.code;
    // if (id === Constant.subcategory_id.find_job) {
    //   // Doanh mục là việc tìm người: mặc định là chọn doanh nghiệp
    //   recordTemp.job_business_type = Constant.job_business_type.business.code;
    // }
    // if (recordTemp.is_anonymous) {
    //   recordTemp.job_business_type = Constant.job_business_type.personal.code;
    // } else {
    //   recordTemp.job_business_type = Constant.job_business_type.business.code;
    // }
    //   setRecord({ ...recordTemp, ...recordDefault });
    // }
    // setIsLoading(false);
    // console.groupEnd();
  };

  const getListingConfig = async () => {
    const resp = await postingServices.getJobPostings();
    if (resp.success && resp.data) {
      setConfig(resp.data);
      initRecord();
    }
  };

  const initRecord = () => {
    let listSave = ['category_id', 'subcategory_id'];

    const defaultType = {
      // Viêc làm
      category_id: Constant.subcategory_id.category_id,
      // Việc tìm người
      subcategory_id: Constant.subcategory_id.subcategory_id
    };

    const id = Constant.subcategory_id.find_job;
    let recordTemp = {};
    recordTemp.flow_id = id;
    recordTemp[Constant.posting.anonymous] = false;
    recordTemp[Constant.posting.name] = record[Constant.posting.name];
    recordTemp[Constant.posting.phone] = record[Constant.posting.phone];
    listSave.forEach(element => {
      recordTemp[element] = defaultType[element];
    });

    recordTemp.job_business_type = Constant.job_business_type.business.code;

    setRecord({ ...recordTemp });
  };

  const changeType = (bool, id) => {
    let temp = { ...record };
    temp[Constant.posting.anonymous] = bool;
    setRecord(temp);
    setType(id);
  };

  const onBack = () => {
    router.push('/');
  };

  if (config?.groups?.length <= 0) return;

  return (
    <>
      <AccountNavigator
        title="Đăng tin tuyển dụng"
        btnLeft={false}
        btnRight={false}
        onPrev={onBack}
      />

      <PageContainer>
        {!isMobile && (
          <TitlePost>
            <h3> Đăng tin tuyển dụng</h3>
          </TitlePost>
        )}

        {isLoading && <PageLoader />}
        <>
          {continuePosting && !isEdit ? (
            <ModalContinue
              setIsLoading={setIsLoading}
              setRecord={setRecord}
              setType={setType}
              setContinuePosting={setContinuePosting}
              setConfig={setConfig}
              setActiveBusiness={setActiveBusiness}
            />
          ) : (
            <>
              {
                {
                  [DISPLAY_TYPE.posting]: (
                    <BlockPosting
                      record={record}
                      setRecord={setRecord}
                      config={config}
                      setConfig={setConfig}
                      getConfigByFlowID={getConfigByFlowID}
                      cities={cities}
                      isEdit={isEdit}
                      categoryConfig={categoryConfig}
                      user={user}
                      userInfo={userInfo}
                      setActiveBusiness={setActiveBusiness}
                    />
                  ),

                  [DISPLAY_TYPE.name]: (
                    <UpdateName
                      record={record}
                      setRecord={setRecord}
                      setType={setType}
                      self={user}
                      user={user}
                    />
                  )
                }[type]
              }
            </>
          )}
        </>
        {activeBusiness && (
          <ModalBusiness
            active={activeBusiness}
            setActive={setActiveBusiness}
            record={record}
            setRecord={setRecord}
            setConfig={setConfig}
          />
        )}
      </PageContainer>
    </>
  );
};

export default PostingLayout;
