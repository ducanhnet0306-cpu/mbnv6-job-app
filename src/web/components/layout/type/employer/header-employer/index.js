import React from 'react';
import { HeaderEmployerWrapper } from './style';
import { AddPostingButton } from '@/components/promo/style';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context';
import { TopbarIcon } from '@/components/layout/type/common/header/header-top/header-nav/style';

const Icon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const HeaderEmployer = () => {
  const router = useRouter();

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <>
      {!isMobile && (
        <HeaderEmployerWrapper>
          <Icon
            icon={<img src="/icons/message.svg" width="20px" height="20px" />}
          />

          <Icon
            icon={<img src="/icons/heart.svg" width="20px" height="20px" />}
          />

          <Icon
            icon={<img src="/icons/bell.svg" width="20px" height="20px" />}
          />

          {/* <AddPostingButton onClick={() => router.push('/')}>
            Tìm việc làm
            <img src="/icons/login-icon-white.svg" width="20px" height="20px" />
          </AddPostingButton> */}
        </HeaderEmployerWrapper>
      )}
    </>
  );
};

export default HeaderEmployer;
