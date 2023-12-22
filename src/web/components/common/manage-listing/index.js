import React, { useState } from 'react';
import { ManageListingClassifiedWrapper } from './style';
import { Resources } from '@/resources';
import { ButtonSearchWhite } from '@/components/dashboard/candidates/style';
import { useRouter } from 'next/router';
import { AccountNavigator } from '@/components/account/style';
import { PopupType } from '../popup';

const ManageListingClassified = () => {
  const router = useRouter();

  const [openSearch, setOpenSearch] = useState(false);
  const [searchValue, setSearchValue] = useState();

  const btnRight = () => {
    return (
      <ButtonSearchWhite type="button" onClick={() => setOpenSearch(true)} />
    );
  };

  const onBack = () => {
    router.back();
  };
  return (
    <>
      <AccountNavigator
        title="Quản lý tin đăng"
        btnLeft={true}
        btnRight={btnRight}
        onPrev={onBack}
      />

      <ManageListingClassifiedWrapper>
        <img src="/images/develop-feature.png" width={360} />
        <div className="title-wrapper">
          <span className="title">Tính năng đang được phát triển</span>
          <span className="sub-title">Xin lỗi vì sự bất tiện này</span>
        </div>
        <a href={Resources.mbnPages.manageListing} target="_blank">
          <div className="button-classified">Xem quản lý tin ở Muaban.net</div>
        </a>
      </ManageListingClassifiedWrapper>

      {openSearch && (
        <Popup
          open
          onClose={() => setOpenSearch(false)}
          type={PopupType.mobileFull}
          body={
            <ModalSearchCandidate
              setOpenSearch={setOpenSearch}
              valueInput={searchValue}
              setValueInput={setSearchValue}
            />
          }
        />
      )}
    </>
  );
};

export default ManageListingClassified;
