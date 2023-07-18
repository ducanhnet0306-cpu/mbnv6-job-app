import { defaultLayout } from "components/layout";
import { createContext, useState, useContext, useEffect } from "react";

export const AppContext = createContext({
  state: {},
  setState: state => {}
});

const defaultState = {
  authorize: {
    token: null,
    self: {
      id: 0,
      image_url:
        "https://cloud.muaban.net/images/thumb-avatar/2023/02/28/206/d4dbcf7c269b4ef89022720b19ad01a3.jpg"
    },
    roles: [],
    setting: {},
    authorized: false,
    loginInfo: {}
  },
  common: {
    isMobile: true,
    footer: {
      about: [
        {
          id: 5,
          parent_id: 0,
          link_type_id: 1,
          code: "about_us",
          name: "Giới thiệu",
          url: "https://beta.muaban.net/contact",
          publish: false,
          no_follow: false,
          target_blank: true,
          sort: 4,
          updated: "2023-02-23T20:24:19.605119+07:00"
        },
        {
          id: 6,
          parent_id: 0,
          link_type_id: 1,
          code: "about_us",
          name: "Quy chế hoạt động",
          url: "https://congty.muaban.net/quy-che-hoat-dong/",
          publish: true,
          no_follow: true,
          target_blank: true,
          sort: 2,
          updated: "2022-09-22T12:03:33.095449+07:00"
        },
        {
          id: 59,
          parent_id: 0,
          link_type_id: 1,
          code: "about_us",
          name: "Điều khoản sử dụng",
          url: "https://muaban.net/",
          ga_category: "",
          ga_action: "",
          publish: true,
          no_follow: true,
          target_blank: true,
          sort: 6,
          updated: "2022-06-20T10:35:47.458196+07:00"
        },
        {
          id: 15,
          parent_id: 2,
          link_type_id: 1,
          code: "about_us",
          name: "Mua hàng an toàn",
          url: "https://congty.muaban.net/tro-giup/nguoi-mua/",
          publish: true,
          no_follow: true,
          target_blank: true,
          sort: 3,
          updated: "2021-10-18T16:39:39.264576+07:00"
        },
        {
          id: 57,
          parent_id: 0,
          link_type_id: 1,
          code: "about_us",
          name: "Liên hệ",
          url: "https://sandbox.muaban.net/",
          ga_category: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          ga_action: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          publish: false,
          no_follow: true,
          target_blank: true,
          sort: 1,
          updated: "2023-02-23T20:23:19.177828+07:00"
        }
      ],
      info: [],
      help: [
        {
          id: 1,
          parent_id: 0,
          link_type_id: 1,
          code: "help",
          name: "Báo giá quảng cáo",
          url: "https://sandbox.muaban.net/",
          ga_category: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          ga_action: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          publish: false,
          no_follow: true,
          target_blank: true,
          sort: 1,
          updated: "2023-02-23T20:23:19.177828+07:00"
        },
        {
          id: 2,
          parent_id: 0,
          link_type_id: 1,
          code: "help",
          name: "Tin tức & khuyến mãi",
          url: "https://sandbox.muaban.net/",
          ga_category: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          ga_action: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          publish: false,
          no_follow: true,
          target_blank: true,
          sort: 1,
          updated: "2023-02-23T20:23:19.177828+07:00"
        },
        {
          id: 3,
          parent_id: 0,
          link_type_id: 1,
          code: "help",
          name: "Hỗ trợ đăng tin",
          url: "https://sandbox.muaban.net/",
          ga_category: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          ga_action: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          publish: false,
          no_follow: true,
          target_blank: true,
          sort: 1,
          updated: "2023-02-23T20:23:19.177828+07:00"
        },
        {
          id: 4,
          parent_id: 0,
          link_type_id: 1,
          code: "help",
          name: "Địa điểm đăng tin",
          url: "https://sandbox.muaban.net/",
          ga_category: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          ga_action: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          publish: false,
          no_follow: true,
          target_blank: true,
          sort: 1,
          updated: "2023-02-23T20:23:19.177828+07:00"
        },
        {
          id: 5,
          parent_id: 0,
          link_type_id: 1,
          code: "help",
          name: "Hướng dẫn thanh toán",
          url: "https://sandbox.muaban.net/",
          ga_category: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          ga_action: "XXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXIXXXXXXXXXI",
          publish: false,
          no_follow: true,
          target_blank: true,
          sort: 1,
          updated: "2023-02-23T20:23:19.177828+07:00"
        }
      ]
    },
    categoryConfig: {}
  },
  config: {
    menuTop: [
      {
        id: 2,
        parent_id: 1,
        code: "favorite",
        ga_category: "menu",
        ga_action: "manage-lising",
        icon_url: "/images/icon/20/manage/manage.svg",
        url: "/dashboard/manage-listing",
        action: "link",
        auth_type: "",
        is_auth: false,
        is_anonymous: true,
        name: "Yêu thích",
        show_title: false
      },
      {
        id: 3,
        parent_id: 1,
        code: "notification",
        ga_category: "menu",
        ga_action: "notification",
        icon_url: "/images/icon/20/bell/bell.svg",
        action: "popup",
        auth_type: "",
        is_auth: true,
        is_anonymous: true,
        name: "Thông báo",
        show_title: false
      },
      {
        id: 4,
        parent_id: 1,
        code: "sign_in",
        ga_category: "menu",
        ga_action: "sign-in",
        icon_url: "/images/icon/24/log-in/lineal.svg",
        url: "/account/login",
        action: "sign-in",
        auth_type: "",
        is_auth: false,
        is_anonymous: true,
        name: "Đăng nhập",
        show_title: true,
        is_button: true
      },
      {
        id: 5,
        parent_id: 1,
        code: "personal",
        ga_category: "menu",
        ga_action: "personal",
        icon_url: "/images/icon/20/profile/profile.svg",
        url: "/account",
        action: "popup",
        auth_type: "",
        is_auth: true,
        is_anonymous: true,
        name: "Cá nhân",
        show_title: false
      },
      {
        id: 6,
        parent_id: 1,
        code: "post",
        ga_category: "menu",
        ga_action: "personal",
        icon_url: "/images/icon/20/profile/profile.svg",
        url: "/dang-tin",
        action: "link",
        auth_type: "",
        is_auth: true,
        is_anonymous: true,
        name: "Đăng tin",
        show_title: true,
        is_button: true
      }
    ],
    menuHome: [],
    menuBottom: [
      {
        id: 21,
        parent_id: 20,
        code: "home",
        ga_category: "bottom",
        ga_action: "home",
        icon_url: "/images/icon/20/house/fill.svg",
        url: "/",
        action: "link",
        auth_type: "",
        is_auth: true,
        is_anonymous: true,
        name: "Trang chủ"
      },
      {
        id: 22,
        parent_id: 20,
        code: "notify",
        ga_category: "bottom",
        ga_action: "notify",
        icon_url: "/images/icon/20/bell/bell.svg",
        url: "/account/notification",
        action: "link",
        auth_type: "",
        is_auth: true,
        is_anonymous: true,
        name: "Thông báo"
      },
      {
        id: 23,
        parent_id: 20,
        code: "add_posting",
        ga_category: "bottom",
        ga_action: "add-posting",
        icon_url: "/images/icon/24/edit/lineal.svg",
        url: "/dang-tin",
        action: "link",
        auth_type: "",
        is_auth: true,
        is_anonymous: true,
        name: "Tuyển dụng"
      },
      {
        id: 24,
        parent_id: 20,
        code: "manage_listing",
        ga_category: "bottom",
        ga_action: "manage-listing",
        icon_url: "/images/icon/20/manage/manage.svg",
        url: "/dashboard/manage-listing",
        action: "link",
        auth_type: "",
        is_auth: true,
        is_anonymous: true,
        name: "Quản lý tin"
      },
      {
        id: 25,
        parent_id: 20,
        code: "personal",
        ga_category: "bottom",
        ga_action: "personal",
        icon_url: "/images/icon/20/profile/profile.svg",
        url: "/account",
        action: "layer",
        auth_type: "",
        is_auth: true,
        is_anonymous: true,
        name: "Cá nhân"
      }
    ],
    menuPersonal: [],
    viewLayout: "row",
    jobConfig: {}
  },
  location: {
    cities: {},
    ward: [],
    street: []
  },
  filter: { resultFilter: {} },
  layoutConfig: { ...defaultLayout }
};

export const AppContextProvider = ({ children, layoutConfig }) => {
  const [providerState, setProviderState] = useState(defaultState);

  console.log("providerState :>> ", providerState);

  useEffect(() => {
    setProviderState({ ...providerState, layoutConfig });
  }, [layoutConfig]);

  const setPartialProviderState = partialState => {
    setProviderState({ ...providerState, ...partialState });
  };

  return (
    <AppContext.Provider
      value={{
        state: providerState,
        setState: setPartialProviderState
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = props => {
  return useContext(AppContext);
};
