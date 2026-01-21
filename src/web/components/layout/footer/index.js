'use client';
import { Container } from '@/components/common';
import { FooterWrapper, FooterContent } from './style';
import { useState } from 'react';
import LoginPopup from '@/components/common/login-popup';

function Footer({ config, data }) {
  const [openLogin, setOpenLogin] = useState(false);
  const [returnUrl, setReturnUrl] = useState('');
  return (
    <FooterWrapper config={config}>
      <Container>
        <FooterContent
          support={data?.support}
          candidate={data?.candidate}
          employer={data?.employer}
          about={data?.about}
          setReturnUrl={setReturnUrl}
          setOpenLogin={setOpenLogin}
        />
      </Container>

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
        />
      )}
    </FooterWrapper>
  );
}

export default Footer;
