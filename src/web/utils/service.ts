//Dịch vụ Addon
export const SERVICE_ADDON = {
  PIN: 10016, // Ghim đầu trang
  TREAT: 10008, // Đãi ngộ
  OUTSTANDING: 10004, // Tiêu đề Nổi bật
  HOT: 10002, //Hot
  URGENT: 10001 // Tuyển gấp
};

export type ServiceTypeAddon =
  (typeof SERVICE_ADDON)[keyof typeof SERVICE_ADDON];

const listBadgeAddon = [
  {
    id: SERVICE_ADDON.HOT,
    name: 'Hot',
    icon: '/images/detail/type/hot.svg',
    bg: '#D90000',
    sort: 1
  },
  {
    id: SERVICE_ADDON.URGENT,
    name: 'Gấp',
    icon: '/images/detail/type/urgent.svg',
    bg: '#017A35',
    sort: 2
  }
];
export type ServiceBadgeAddon = {
  id: number;
  name: string;
  icon: string;
  bg: string;
};

export const getServiceCardAddon = (types: ServiceTypeAddon[]) => {
  const hasTreat = types?.includes(SERVICE_ADDON.TREAT);
  const isOutstanding = types?.includes(SERVICE_ADDON.OUTSTANDING);
  const isPin = types?.includes(SERVICE_ADDON.PIN);
  const badges =
    types?.length > 0
      ? listBadgeAddon
          .filter(badge => types.includes(badge.id))
          .sort((a, b) => a.sort - b.sort)
      : [];

  return {
    hasTreat,
    badges,
    isOutstanding,
    isPin
  };
};

//Dịch vụ hiển thị
export const SERVICE_DISPLAY = {
  OUTSTANDING: 9032, // Nổi bật
  HIGHT: 9016, //Cao cấp
  PROFESSIONAL: 9008, //Chuyên nghiêp
  STANDARD: 9004, //Tiểu chuẩn
  SAVE: 9002, //Tiết kiếm
  FREE: 9001 //Hiển thị - Miễn phí
};

export type ServiceTypeDisplay =
  (typeof SERVICE_DISPLAY)[keyof typeof SERVICE_DISPLAY];

export const getServiceCardDisplay = (types: ServiceTypeDisplay[]) => {
  if (types?.includes(SERVICE_DISPLAY.OUTSTANDING)) {
    return {
      background: '#F5FCFF',
      showContact: true,
      isPin: true,
      borderColor: '#084AB9'
    };
  }

  if (types?.includes(SERVICE_DISPLAY.HIGHT)) {
    return {
      background: '#F5FCFF',
      showContact: true,
      isPin: false,
      borderColor: '#084AB9'
    };
  }

  if (types?.includes(SERVICE_DISPLAY.PROFESSIONAL)) {
    return {
      background: '#F5FCFF',
      showContact: false,
      isPin: false,
      borderColor: '#084AB9'
    };
  }

  if (
    types?.includes(SERVICE_DISPLAY.STANDARD) ||
    types?.includes(SERVICE_DISPLAY.SAVE)
  ) {
    return {
      background: '#FFFBF7',
      showContact: false,
      isPin: false,
      borderColor: '#FFC080'
    };
  }

  return {
    background: '#FFFFFF',
    showContact: false,
    isPin: false,
    borderColor: '#E3E3E5'
  };
};
