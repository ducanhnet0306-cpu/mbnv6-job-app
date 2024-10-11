import React, { useEffect } from 'react';
import {
  Content,
  ContentModal,
  ItemContent,
  Logo,
  WrapperButton
} from './style';
import { Constant, Resources } from 'resources';
import PropTypes from 'prop-types';
import { useRouter } from 'next/router';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { bodyOverflow } from '@/utils/common';

const contentData = {
  title:
    'Bạn cần xác thực doanh nghiệp/hộ kinh doanh trước khi gia hạn. Nhận thêm các quyền lợi:',
  items: [
    {
      id: 1,
      title: `Hiển thị tin đăng dưới dạng <b>doanh nghiệp/ hộ kinh doanh</b>`
    },
    {
      id: 2,
      title: `Tặng tới <b>30 lượt mua hồ sơ</b> ứng viên từ kho hồ sơ sẵn có`
    },
    {
      id: 3,
      title: `<b>Trang thông tin doanh nghiệp</b> chuyên nghiệp`
    },
    {
      id: 4,
      title: `Hiển thị <b>Logo công ty</b> tại trang chủ`
    }
  ]
};

const VerifyBusinessModal = ({
  setVerifyBusiness,
  verifyBusiness,
  record,
  setRecord,
  actionCloseModal,
  actionSaveLocalStore
}) => {
  const router = useRouter();

  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    bodyOverflow(verifyBusiness);
    return () => bodyOverflow(false);
  }, [verifyBusiness]);

  const handleModal = () => {
    router.push(Resources.pages.create_business);
    setVerifyBusiness(false);
  };

  const handleClose = hasChangeType => {
    if (hasChangeType) {
      // Đóng modal reset job_business_type là Cá nhân
      let temp = { ...record };
      temp.job_business_type = Constant.job_business_type.personal.code;
      setRecord(temp);

      if (actionSaveLocalStore) {
        actionSaveLocalStore();
      }
    }
    setVerifyBusiness(false);
    if (actionCloseModal) {
      actionCloseModal();
    }
  };

  const ModalContent = () => {
    return (
      <>
        <ContentModal>
          <Logo>
            <div className="logo"></div>
          </Logo>

          <Content>
            <p className="title"> {contentData.title}</p>
            {contentData.items.map((content, index) => (
              <ItemContent key={content.id || title}>
                <span className="icon"></span>
                <div
                  className="content"
                  dangerouslySetInnerHTML={{ __html: content.title }}
                ></div>
              </ItemContent>
            ))}
          </Content>

          <WrapperButton>
            <button onClick={handleModal}>Xác thực ngay</button>
          </WrapperButton>
        </ContentModal>
      </>
    );
  };

  return (
    <Popup
      open={verifyBusiness}
      onClose={handleClose}
      scrollBody={false}
      type={PopupType.center}
      width={isMobile ? '95%' : '480px'}
      closeWhenClickOutside={false}
      onScrollBody={false}
      isSubModal={true}
      headerConfig={{
        title: 'Cần xác thực doanh nghiệp'
      }}
      body={ModalContent()}
      footerStyle={{ padding: '12px 12px 16px' }}
    />
  );
};

VerifyBusinessModal.propTypes = {
  hasChangeType: PropTypes.bool,
  actionCloseModal: PropTypes.func
};
VerifyBusinessModal.defaultProps = {
  hasChangeType: false,
  actionCloseModal: null
};

export default VerifyBusinessModal;
