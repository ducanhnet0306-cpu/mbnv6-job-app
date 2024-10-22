import { useEffect, useState } from 'react';
import { PageContainer, TitlePost } from './styled';
import { useRouter } from 'next/router';
import { useAppContext } from '@/context';
import { getHash } from '@/utils/common';
import { storage } from '@/browser/storage';
import { Constant, Resources } from '@/resources';
import { categoryServices, classifiedServices, userServices } from '@/services';
import { toast } from 'react-toastify';
import { postingServices } from '@/services/posting-service';
import BlockPosting from './block';
import { PageLoader } from '../common';
import ModalContinue from './modal-continue';
import UpdateName from './customer/update-name';
import { AccountNavigator } from '../account/style';
import VerifyBusinessModal from './verify-business';
import { userAction } from '@/context/actions/user-action';
// import CustomerInfor from './customer';

export const DISPLAY_TYPE = {
  default: 0,
  posting: 1,
  customer: 2,
  update_name: 3
};

const PostingLayout = props => {
  const { cities } = props;
  const router = useRouter();
  const {
    state: {
      common: { isMobile },
      user: { self, loginInfo }
    },
    dispatch
  } = useAppContext();

  const hashPath = getHash(router.asPath);
  const recordStorage = storage.getCache(Constant.storageKey.posting);

  const [isEdit, setIsEdit] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  // flow user là đại lý
  // const [isAgent, setIsAgent] = useState(false);
  const [user, setUser] = useState(null);
  const [userInfo, setUserInfo] = useState({});
  const [continuePosting, setContinuePosting] = useState(
    recordStorage ? true : false
  );
  const [record, setRecord] = useState({});
  const [displayType, setDisplayType] = useState(DISPLAY_TYPE.default);
  const [config, setConfig] = useState({});
  const [saveLocalStore, setSaveLocalStore] = useState(false);
  const [categoryConfig, setCategoryConfig] = useState({});
  const [postByStaff, setPostByStaff] = useState(false);
  const [verifyBusiness, setVerifyBusiness] = useState(false);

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
    getCategoryConfig();
    getSelf();
  }, []);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'PageView',
      pageType: hashPath.id ? 'edit_post' : 'Post',
      pagePlatform: 'Web'
    });
    // lấy thông tin Tin đăng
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

    if (hashPath.user_id && self.id > 0 && self.is_cpanel) {
      setPostByStaff(true);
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
      // flow user là đại lý
      // setIsAgent(self.is_agent);
      if (!user.full_name || !user.phone) {
        // flow cập nhật thông tin user
        changeDisplayType(false, DISPLAY_TYPE.update_name);
      } else {
        // Nếu flow user là Đại lý cần kiểm tra: !user.is_agent
        changeDisplayType(false, DISPLAY_TYPE.posting);
      }
    }
  }, [user]);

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
      setRecord(result);
      setDisplayType(DISPLAY_TYPE.posting);
    } else {
      toast.error(res.error.message);
      router.push(Resources.pages.manageListing);
    }
    setIsLoading(false);
  };

  const changeDisplayType = (is_anonymous, id) => {
    let temp = { ...record };
    temp[Constant.posting.anonymous] = is_anonymous;
    setRecord(temp);
    setDisplayType(id);
  };

  const getUser = async id => {
    let resp = await userServices.getUser(id);
    if (resp && resp.success) {
      setUser({ ...resp.data, is_staff: true });
    } else {
      setIsLoading(false);
    }
  };

  const actionSaveLocalStore = () => !saveLocalStore && setSaveLocalStore(true);

  const getCategoryConfig = async () => {
    const resp = await categoryServices.getConfig();
    if (resp.success) {
      setCategoryConfig(resp.data);
    }
  };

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
      {isLoading && <PageLoader />}
      {Object.keys(config).length > 0 && (
        <PageContainer>
          {!isMobile && (
            <TitlePost>
              <h3> Đăng tin tuyển dụng</h3>
            </TitlePost>
          )}
          <>
            {continuePosting && !isEdit ? (
              <ModalContinue
                setIsLoading={setIsLoading}
                setRecord={setRecord}
                setDisplayType={setDisplayType}
                setContinuePosting={setContinuePosting}
                postByStaff={postByStaff}
                user={user}
              />
            ) : (
              <>
                {/* flow user là đại lý */}
                {/* {!isEdit && isAgent && type == DISPLAY_TYPE.default ? (
                  <PostingChoiceWrapper>
                    <h4>Chọn hình thức đăng tin</h4>
                    <PostingChoice>
                      <ChoiceItem
                        onClick={() => changeType(false, DISPLAY_TYPE.posting)}
                      >
                        <div>
                          <InputRadio type="radio" />
                          <p>Đăng tin cho tôi</p>
                          <IconArrow />
                        </div>
                      </ChoiceItem>
                      <ChoiceItem
                        onClick={() => changeType(true, DISPLAY_TYPE.customer)}
                      >
                        <div>
                          <InputRadio type="radio" />
                          <p>Đăng tin cho khách</p>
                          <IconArrow />
                        </div>
                      </ChoiceItem>
                    </PostingChoice>
                  </PostingChoiceWrapper>
                ) : null} */}
                {
                  {
                    [DISPLAY_TYPE.posting]: (
                      <BlockPosting
                        record={record}
                        setRecord={setRecord}
                        config={config}
                        cities={cities}
                        isEdit={isEdit}
                        categoryConfig={categoryConfig}
                        user={user}
                        userInfo={userInfo}
                        actionSaveLocalStore={actionSaveLocalStore}
                        setSaveLocalStore={setSaveLocalStore}
                        setVerifyBusiness={setVerifyBusiness}
                      />
                    ),

                    // [DISPLAY_TYPE.customer]: (
                    //   <CustomerInfor
                    //     record={record}
                    //     setRecord={setRecord}
                    //     setType={setType}
                    //   />
                    // ),
                    [DISPLAY_TYPE.update_name]: <UpdateName user={user} />
                  }[displayType]
                }
              </>
            )}
          </>

          {verifyBusiness && (
            <VerifyBusinessModal
              setVerifyBusiness={setVerifyBusiness}
              verifyBusiness={verifyBusiness}
              record={record}
              setRecord={setRecord}
              actionSaveLocalStore={actionSaveLocalStore}
            />
          )}
        </PageContainer>
      )}
    </>
  );
};

export default PostingLayout;
