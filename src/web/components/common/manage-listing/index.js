import React from 'react';
import { ManageListingClassifiedWrapper } from './style';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import { AccountNavigator } from '@/components/account/style';

const ManageListingClassified = () => {
  const router = useRouter();

  const onBack = () => {
    router.back();
  };
  return (
    <>
      <AccountNavigator
        title="Quản lý tin đăng"
        btnLeft={true}
        btnRight={() => {}}
        onPrev={onBack}
      />

      <ManageListingClassifiedWrapper>
        <img src="/images/develop-feature.png" width={360} alt="" />
        <div className="title-wrapper">
          <span className="title">Tính năng đang được phát triển</span>
          <span className="sub-title">Xin lỗi vì sự bất tiện này</span>
        </div>
        <a href={Resources.mbnPages.manageListing} target="_blank">
          <div className="button-classified">Xem quản lý tin ở Muaban.net</div>
        </a>
      </ManageListingClassifiedWrapper>
    </>
  );
};

export default ManageListingClassified;
