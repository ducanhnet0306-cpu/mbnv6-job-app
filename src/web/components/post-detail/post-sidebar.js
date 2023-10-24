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
import { classifiedServices } from '@/services';
import { Resources } from '@/resources';
import { SplitLine } from '../common';
import { Button, ButtonVariant } from '../common/form';
import { toast } from 'react-toastify';
import JobApply from '../job-apply';

const PostSidebar = ({ detail }) => {
  const [userInfo, setUserInfo] = useState({});
  const [showPhone, setShowPhone] = useState(false);
  const [openApply, setOpenApply] = useState(false);

  useEffect(() => {
    getDetailUser();
    setShowPhone(false);
  }, [detail]);

  const getDetailUser = async () => {
    const contact = {
      full_name: detail.contact_name,
      phone: detail.phone,
      post_hidden_microsite: true
    };
    if (!detail.is_anonymous && detail.user_id != 0) {
      const res = await classifiedServices.getProfile({ id: detail.user_id });
      if (res.success && detail.phone == res.data.phone) {
        setUserInfo({ ...contact, ...res.data });
      } else {
        setUserInfo({ ...contact });
      }
    } else {
      setUserInfo({ ...contact });
    }
  };

  const onShowPhone = () => {
    if (!showPhone) {
      setShowPhone(true);
    }

    navigator.clipboard.writeText(userInfo.phone);
    toast.success('Đã sao chép số điện thoại');
  };

  const onApply = () => {
    setOpenApply(true);
  };

  const getHiddenPhone = (phone = '') => `${phone.substring(0, 4)}******`;

  const avatar = userInfo.image_url ?? Resources.images.defaultAvatar;

  // Nếu bài đăng cho phép nt và gọi điện thì group các button, ngược lại hiển thị button tách biệt.
  const grouped = detail.allow_message && detail.allow_call;

  const showApplyButton = !detail.is_anonymous;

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

          {showApplyButton && (
            <Button variant={ButtonVariant.solidGreen} onClick={onApply}>
              <img src="/icons/apply.svg" />
              <span>Ứng tuyển ngay</span>
            </Button>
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

      {openApply && (
        <JobApply
          isActive={openApply}
          setActive={setOpenApply}
          detail={detail}
        />
      )}

      <PostSidebarMobileWrapper grouped={grouped}>
        {detail.allow_message && <MessageButton>Nhắn tin</MessageButton>}

        {showApplyButton && (
          <ApplyButton onClick={onApply}>Ứng tuyển</ApplyButton>
        )}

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
