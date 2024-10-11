import React, { useEffect, useState } from 'react';
import Meta from '../seo/meta';
import SlickStyle from '@/styles/slick';
import { AccountNavigator } from '@/components/account/style';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import InfoBusiness from './create';
import { jobServices } from '@/services';
import { useAppContext } from '@/context';
import ModalWarningVerify from './modal-warning';
import VerifyOrg from '@/components/common/manage-business/verify-org';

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

export const TITLE_FORM_BUSINESS = {
  info: 'Thông tin doanh nghiệp',
  create: 'Tạo thông tin doanh nghiệp '
};

const ManageInfoBusiness = props => {
  const { jobConfig } = props;
  const router = useRouter();
  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [step, setStep] = useState('');
  const [data, setData] = useState({});
  const [topTitle, setTopTitle] = useState(TITLE_FORM_BUSINESS.info);
  const [isEdit, setIsEdit] = useState(false);
  const [openAddPhone, setOpenAddPhone] = useState(false);
  const [orgType, setOrgType] = useState('');
  const [modalWarning, setModalWarning] = useState(false);

  // Kiểm tra số điện thoại của user
  useEffect(() => {
    if (!self?.phone) {
      setStep(STEP_BUSINESS.INFO);
      setOpenAddPhone(true);
    } else {
      getInfoOrganization();
    }
  }, []);

  const onBack = () => {
    router.push(Resources.pages.employer);
  };

  const handleEdit = () => {
    setIsEdit(true);
    setStep(STEP_BUSINESS.INFO);
  };

  /**
   * Lấy thông tin doanh nghiệp
   */
  const getInfoOrganization = async () => {
    const resp = await jobServices.getOrganization();
    if (resp.success && resp.data) {
      setStep(STEP_BUSINESS.VERIFY);
      setData(resp.data);
      setTopTitle(TITLE_FORM_BUSINESS.create);
    } else {
      setStep(STEP_BUSINESS.INFO);
    }
  };

  const renderContent = () => {
    return (
      <>
        {
          {
            [STEP_BUSINESS.INFO]: (
              <InfoBusiness
                setStep={setStep}
                setTopTitle={setTopTitle}
                topTitle={topTitle}
                jobConfig={jobConfig}
                setData={setData}
                isEdit={isEdit}
                setIsEdit={setIsEdit}
                getInfoOrganization={getInfoOrganization}
                openAddPhone={openAddPhone}
                setOpenAddPhone={setOpenAddPhone}
                self={self}
                setOrgType={setOrgType}
                orgType={orgType}
                data={data}
                dispatch={dispatch}
                setModalWarning={setModalWarning}
              />
            ),
            [STEP_BUSINESS.VERIFY]: (
              <VerifyOrg
                data={data}
                handleEdit={handleEdit}
                topTitle={topTitle}
              />
            )
          }[step]
        }

        {modalWarning && (
          <ModalWarningVerify
            modalWarning={modalWarning}
            setModalWarning={setModalWarning}
          />
        )}
      </>
    );
  };

  return (
    <>
      <Meta title="Thông tin doanh nghiệp" />

      <SlickStyle />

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
