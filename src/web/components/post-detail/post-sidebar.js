import { useEffect, useState } from "react";
import {
  PostSidebarButtonWrapper,
  PostSidebarWrapper,
  UserInfoWrapper
} from "./style";
import { userServices } from "@/services";
import { Resources } from "@/resources";
import { SplitLine } from "../common";
import { Button, ButtonVariant } from "../common/form";
import { toast } from "react-toastify";

const PostSidebar = ({ detail }) => {
  const [userInfo, setUserInfo] = useState({});
  const [showPhone, setShowPhone] = useState(false);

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
      toast.info("Đã sao chép số điện thoại");
    }
  };

  const getHiddenPhone = (phone = "") => `${phone.substring(0, 4)}******`;

  const avatar =
    userInfo.image_url ??
    `${Resources.icon.staticUrl}/images/account/avatar-default.png`;

  return (
    <PostSidebarWrapper>
      <UserInfoWrapper>
        <img alt="avatar" src={avatar} />
        <span>{userInfo.full_name}</span>
      </UserInfoWrapper>

      <SplitLine
        heightDesktop={1}
        heightMobile={0}
        bgrcolor="var(--cement-lighter)"
      />

      <PostSidebarButtonWrapper>
        <Button variant={ButtonVariant.solidGreen}>
          <img src="/icons/apply.svg" />
          <span>Ứng tuyển ngay</span>
        </Button>

        {userInfo.phone && (
          <Button variant={ButtonVariant.outline} onClick={onShowPhone}>
            <img src="/icons/phone.svg" />
            <span>
              {showPhone ? (
                userInfo.phone
              ) : (
                <>{getHiddenPhone(userInfo.phone)} Bấm để hiện số</>
              )}
            </span>
          </Button>
        )}
      </PostSidebarButtonWrapper>
    </PostSidebarWrapper>
  );
};

export default PostSidebar;
