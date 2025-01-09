import React, { useEffect, useState } from 'react';
import { AccountNavigator } from '@/components/account/style';
import { useRouter } from 'next/router';
import { Constant, Resources } from '@/resources';
import { useAppContext } from '@/context';
import Meta from '../common/seo/meta';
import VerifyOrg from './verify-org';
import InfoBusiness from './create';
import { orgServices, recruiterServices } from '@/services';
import { StepsType } from './input/data';
import { storage } from '@/browser/storage';
import { toast } from 'react-toastify';

export const STEP_BUSINESS = {
  /**
   * Step Tạo/ Cập nhật thông tin Doanh nghiêp
   */
  INFO: 'info',
  /**
   * Step Xác minh thông tin Doanh nghiêp
   */
  VERIFY: 'verify'
};

const topTitle = 'Tạo thông tin doanh nghiệp - 02';

const ManageInfoBusiness = props => {
  const { jobConfig } = props;
  const router = useRouter();
  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [stepWrapper, setStepWrapper] = useState('');
  const [data, setData] = useState({});

  const [isEdit, setIsEdit] = useState(false);
  const [openAddPhone, setOpenAddPhone] = useState(false);
  const [isOnboardScreen, setIsOnboardScreen] = useState(true);
  const [loading, setLoading] = useState(false);

  // Bước cho step INFO
  const [step, setStep] = useState(StepsType.INFO);

  const storageOrg =
    storage.getCache(Constant.storageKey.manage_business) || {};

  const storageOrgValues = Object.hasOwn(
    storageOrg,
    Constant.storageKey.manage_business
  );

  const isSaveStore = !isEdit && storageOrgValues;

  // Kiểm tra số điện thoại của user
  useEffect(() => {
    getInfoOrganization();
  }, []);

  useEffect(() => {
    // Kểm tra
    if (isSaveStore) {
      setIsOnboardScreen(false);
    }
  }, []);

  const onBack = () => {
    router.push(Resources.pages.employer);
  };

  const handleEdit = type => {
    setIsEdit(true);
    setStepWrapper(STEP_BUSINESS.INFO);
    /**
     * Chỉnh sửa theo bước
     * - TTDN
     * - Upload file
     */
    setStep(type);
    window.scrollTo(0, 0);
  };

  /**
   * Lấy thông tin doanh nghiệp
   */
  const getInfoOrganization = async () => {
    const resp = await orgServices.getOrganization();
    if (resp.success && resp.data) {
      setStepWrapper(STEP_BUSINESS.VERIFY);
      setData({
        ...resp.data
      });
      setIsOnboardScreen(false);
    } else {
      setStepWrapper(STEP_BUSINESS.INFO);
      setData({});
    }
  };

  // Hủy xác minh  doanh nghiệp
  const handleUnlinkOrg = async nextFunction => {
    setLoading(true);
    const resp = await recruiterServices.unlinkOrganization();
    if (resp.success) {
      if (nextFunction) {
        nextFunction();
      }
      toast.success(resp?.data?.message);
      setIsEdit(false);
      getInfoOrganization();
      setIsOnboardScreen(true);
      window.scrollTo(0, 0);
    } else {
      toast.error(resp?.error?.message);
    }
    setLoading(false);
  };

  // Khôi phục thông tin doanh nghiệp
  const handleRestoreOrg = async () => {
    setLoading(true);
    const resp = await recruiterServices.restoreOrganization();

    if (resp.success) {
      toast.success(resp?.data?.message);
      window.scrollTo(0, 0);
      getInfoOrganization();
    } else {
      toast.error(resp?.error?.message);
    }
    setLoading(false);
  };

  const renderContent = () => {
    return (
      <>
        {
          {
            [STEP_BUSINESS.INFO]: (
              <InfoBusiness
                setStepWrapper={setStepWrapper}
                topTitle={topTitle}
                jobConfig={jobConfig}
                setData={setData}
                isEdit={isEdit}
                setIsEdit={setIsEdit}
                getInfoOrganization={getInfoOrganization}
                openAddPhone={openAddPhone}
                setOpenAddPhone={setOpenAddPhone}
                self={self}
                data={data}
                dispatch={dispatch}
                isOnboardScreen={isOnboardScreen}
                setIsOnboardScreen={setIsOnboardScreen}
                step={step}
                setStep={setStep}
                handleUnlinkOrg={handleUnlinkOrg}
              />
            ),
            [STEP_BUSINESS.VERIFY]: (
              <VerifyOrg
                data={data}
                handleEdit={handleEdit}
                topTitle={topTitle}
                jobConfig={jobConfig}
                getInfoOrganization={getInfoOrganization}
                handleUnlinkOrg={handleUnlinkOrg}
                handleRestoreOrg={handleRestoreOrg}
                loading={loading}
              />
            )
          }[stepWrapper]
        }
      </>
    );
  };

  return (
    <>
      <Meta title="Thông tin doanh nghiệp" />

      <AccountNavigator
        title={topTitle}
        btnLeft={true}
        btnRight={() => {}}
        onPrev={onBack}
      />

      {renderContent()}
    </>
  );
};

export default ManageInfoBusiness;
