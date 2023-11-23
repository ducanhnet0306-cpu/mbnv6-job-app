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
import { classifiedServices, jobServices } from '@/services';
import { Resources } from '@/resources';
import { SplitLine } from '../common';
import { Button, ButtonVariant } from '../common/form';
import { toast } from 'react-toastify';
import JobApply from '../job-apply';

const PostSidebar = ({
  detail,
  authorized,
  openChat,
  categoryConfig,
  citiesConfig
}) => {
  const [userInfo, setUserInfo] = useState({});
  const [showPhone, setShowPhone] = useState(false);
  const [openApply, setOpenApply] = useState(false);
  const [loading, setLoading] = useState(false);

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
    pushCallGA();

    if (!showPhone) {
      setShowPhone(true);
    }

    navigator.clipboard.writeText(userInfo.phone);
    toast.success('Đã sao chép số điện thoại');
  };

  const onApply = async () => {
    pushApplyGA();

    if (!authorized) {
      setOpenApply(true);
      return;
    }

    setLoading(true);

    const checkApplyResp = await jobServices.checkApplied({
      recruiter_id: detail.user_id,
      classified_id: detail.id
    });
    if (checkApplyResp.success && !checkApplyResp.data.is_applied) {
      setOpenApply(true);
    } else {
      const msg =
        checkApplyResp.error.message ||
        'Bạn đã ứng tuyển tin đăng này trước đó';
      toast.info(msg);
    }

    setLoading(false);
  };

  const chatHandler = () => {
    openChat();
  };

  const getHiddenPhone = (phone = '') => `${phone.substring(0, 4)}******`;

  const getGAData = () => ({
    post_id: detail.id,
    post_category: categoryConfig[detail.category_id]?.name || null,
    post_category2: categoryConfig[detail.subcategory_id]?.name || null,
    company_id: detail.company_id || null,
    company_name: detail.company_name || null,
    salary: detail.price_display,
    location: detail.location
  });

  const pushCallGA = () => {
    const data = {
      event: 'click_call',
      ...getGAData()
    };
    dataLayer.push(data);
  };

  const pushChatGA = () => {
    const data = {
      event: 'click_chat',
      ...getGAData()
    };
    dataLayer.push(data);
  };

  const pushApplyGA = () => {
    const data = {
      event: 'click_apply_job',
      ...getGAData()
    };
    dataLayer.push(data);
  };

  const onClickChat = () => {
    pushChatGA();
    chatHandler();
  };

  const avatar = userInfo.image_url ?? Resources.images.defaultAvatar;

  // Nếu bài đăng cho phép nt và gọi điện thì group các button, ngược lại hiển thị button tách biệt.
  const grouped = !detail.is_anonymous;
  // Chỉ hiện thị Chat trên Sandbox
  const isChatSandbox =
    detail.chat !== 'undefined' &&
    detail.chat &&
    detail.chat.chat_type === 'chat_app';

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

          {!detail.is_anonymous && (
            <Button
              variant={ButtonVariant.solidGreen}
              onClick={onApply}
              disabled={loading}
            >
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

          {!detail.is_anonymous && isChatSandbox && (
            <Button variant={ButtonVariant.outline} onClick={onClickChat}>
              <img src="/icons/chat.svg" />
              <span>
                <span>Nhắn tin</span>
              </span>
            </Button>
          )}
        </PostSidebarButtonWrapper>
      </PostSidebarWrapper>

      {openApply && (
        <JobApply
          setActive={setOpenApply}
          detail={detail}
          categoryConfig={categoryConfig}
          citiesConfig={citiesConfig}
        />
      )}

      <PostSidebarMobileWrapper grouped={grouped}>
        {/* {!detail.is_anonymous && <MessageButton>Nhắn tin</MessageButton>} */}

        {!detail.is_anonymous && (
          <ApplyButton onClick={onApply} disabled={loading}>
            Ứng tuyển
          </ApplyButton>
        )}

        {!detail.is_anonymous && isChatSandbox && (
          <MessageButton order={1} onClick={onClickChat}>
            <a onClick={chatHandler}>Nhắn tin</a>
          </MessageButton>
        )}

        <CallButton order={2} onClick={pushCallGA}>
          <a href={`tel:${userInfo.phone}`}>Gọi ngay</a>
        </CallButton>
      </PostSidebarMobileWrapper>
    </>
  );
};

export default PostSidebar;
