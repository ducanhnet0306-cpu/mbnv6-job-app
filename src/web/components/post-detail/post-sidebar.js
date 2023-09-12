import { useEffect, useState } from 'react';
import {
  ApplyButton,
  CallButton,
  MessageButton,
  PostSidebarButtonWrapper,
  PostSidebarMobileWrapper,
  PostSidebarWrapper,
  UserInfoWrapper
} from './style';
import { userServices } from '@/services';
import { Resources } from '@/resources';
import { SplitLine } from '../common';
import { Button, ButtonVariant } from '../common/form';
import { toast } from 'react-toastify';
import JobApply from '../job-apply';
import JobApply from '../job-apply';

const PostSidebar = ({ detail }) => {
  const [userInfo, setUserInfo] = useState({});
  const [showPhone, setShowPhone] = useState(false);
  const [activeRecruit, setActiveRecruit] = useState(false);
  const [activeRecruit, setActiveRecruit] = useState(false);

  useEffect(() => {
    if (detail.user_id > 0) {
      getUserInfo(detail.user_id);
    } else if (Object.keys(detail).length > 0) {
      const contact = {
        full_name: detail.contact_name,
        phone: detail.phone,
        post_hidden_microsite: true
      };
      setUserInfo(contact);
    }
  }, [detail.user_id]);

  const getUserInfo = async id => {
    const contact = {
      full_name: detail.contact_name,
      phone: detail.phone,
      post_hidden_microsite: true
    };
    const resp = await userServices.getUserProfile({ id });
    if (resp.success) {
      setUserInfo({ ...resp.data });
    } else {
      setUserInfo(contact);
    }
  };

  const onShowPhone = () => {
    if (!showPhone) {
      setShowPhone(true);
      navigator.clipboard.writeText(userInfo.phone);
      toast.info('Đã sao chép số điện thoại');
    }
  };

  const onApply = () => {
    setActiveRecruit(true);
  };
  const onApply = () => {
    setActiveRecruit(true);
  };

  const getHiddenPhone = (phone = '') => `${phone.substring(0, 4)}******`;

  const avatar =
    userInfo.image_url ??
    `${Resources.icon.staticUrl}/images/avatar-default.png`;

  // Nếu bài đăng cho phép nt và gọi điện thì group các button, ngược lại hiển thị button tách biệt.
  const grouped = detail.allow_message && detail.allow_call;

  return (
    <>
      <PostSidebarWrapper>
        <UserInfoWrapper>
          <img alt="avatar" src={avatar} />
          <span>{userInfo.full_name}</span>
        </UserInfoWrapper>

        <PostSidebarButtonWrapper>
          <SplitLine
            heightDesktop={1}
            heightMobile={0}
            bgrcolor="var(--cement-lighter)"
          />

          <Button variant={ButtonVariant.solidGreen} onClick={onApply}>
            <img src="/icons/apply.svg" />
            <span>Ứng tuyển ngay</span>
          </Button>

          {activeRecruit && (
            <JobApply
              isActive={activeRecruit}
              setActive={setActiveRecruit}
              detail={detail}
            />
          )}

          {userInfo.phone && (
            <Button variant={ButtonVariant.outline} onClick={onShowPhone}>
              <img src="/icons/phone.svg" />
              <span>
                {showPhone ? (
                  userInfo.phone
                ) : (
                  <span className="show-phone">
                    {getHiddenPhone(userInfo.phone)} Bấm để hiện số
                  </span>
                )}
              </span>
            </Button>
          )}
        </PostSidebarButtonWrapper>
      </PostSidebarWrapper>

      <PostSidebarMobileWrapper grouped={grouped}>
        {detail.allow_message && <MessageButton>Nhắn tin</MessageButton>}

        <ApplyButton onClick={onApply}>Ứng tuyển</ApplyButton>

        {/* Luôn hiển thị nút "Gọi ngay", khi nào xong logic cho phép user
        cấu hình contact method sẽ hiển thị theo logic. */}
        {(true || detail.allow_call) && (
          <CallButton order={grouped ? 3 : 1}>
            <a href={`tel:${userInfo.phone}`}>Gọi ngay</a>
          </CallButton>
        )}
      </PostSidebarMobileWrapper>
    </>
  );
};

export default PostSidebar;
