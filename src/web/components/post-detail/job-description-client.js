import { useEffect, useRef, useState } from 'react';
import { JobDescriptionContent } from './style';
import { copyToClipboard } from '@/utils/common';
import { trackingContact } from '@/utils/listing';
import { Constant } from '@/resources';
import { getEncryptedPhone } from '@/utils/detail';

const JobDescriptionClient = ({
  body,
  detail,
  self,
  authorized,
  setShowLogin
}) => {
  const contentRef = useRef(null);
  const openedPhonesRef = useRef(new Set());

  useEffect(() => {
    if (!contentRef.current) return;
    contentRef.current.innerHTML = body;
  }, [body]);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const handleClick = async e => {
      const btn = e.target.closest('.show-phone');
      if (!btn) return;

      const wrapper = btn.closest('.phone-hidden');
      if (!wrapper) return;

      const phone = wrapper.dataset.phone;
      const phoneEnc = wrapper.dataset.phoneEnc;

      // Nếu đã mở rồi → bỏ qua
      if (openedPhonesRef.current.has(phoneEnc)) return;

      if (!authorized) {
        setShowLogin(true);
        return;
      }

      let finalPhone = phone;

      if (!finalPhone && phoneEnc) {
        finalPhone = await getEncryptedPhone(detail.id, phoneEnc, self.id);
      }
      if (!finalPhone) return;

      // Đánh dấu đã mở
      openedPhonesRef.current.add(phoneEnc);

      // Hiện số
      const numberSpan = wrapper.querySelector('span');
      if (numberSpan) numberSpan.textContent = finalPhone;

      // Ẩn nút "Hiện số"
      btn.style.display = 'none';

      copyToClipboard(finalPhone);
      trackingContact(
        detail.id,
        detail.user_id,
        Constant.tracking_contact_type.call
      );

      // Tooltip
      const tooltip = wrapper.parentElement.querySelector('.tool-tips');
      if (tooltip) {
        tooltip.classList.add('show');
        setTimeout(() => tooltip.classList.remove('show'), 6000);
      }
    };

    el.addEventListener('click', handleClick);
    return () => el.removeEventListener('click', handleClick);
  }, [authorized, detail.id, self?.id]);

  return <JobDescriptionContent ref={contentRef} />;
};

export default JobDescriptionClient;
