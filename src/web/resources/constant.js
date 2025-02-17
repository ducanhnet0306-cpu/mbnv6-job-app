export const Constant = {
  layout: {
    style: {
      common: 'common',
      employer: 'employer'
    },
    width: {
      lg: 990
    }
  },
  menu: {
    code: {
      personal: 'personal',
      notify: 'notify',
      manageListing: 'manage_listing',
      chat: 'chat',
      manageCandidate: 'manage_candidates',
      employer: 'employer'
    },
    action: {
      link: 'link',
      signIn: 'sign-in',
      signOut: 'sign-out',
      popup: 'popup',
      list: 'list',
      chat: 'chat'
    }
  },
  storageKey: {
    token: 'token',
    favorite_classifieds: 'favorite_classifieds',
    favorite_candidates: 'favorite_candidates',
    uid: 'user_uid',
    data_reset_password: 'data_reset_password',
    agent_reset_password: 'agent_reset_password',
    hiddenConfirmDeleteInboxModal: 'hidden_confirm_delete_inboxes',
    hiddenConfirmViewCandidate: 'hidden_confirm_view_candidate',
    logoutMessage: 'logoutMessage',
    mbn_cid: 'mbn_cid',
    posting: 'posting_classified',
    manage_business: 'manage_business'
  },
  pagination: {
    dots: '...',
    max_limit: 100,
    limit: 20,
    boundary: 5,
    boundary_listing: 9
  },
  favorites: {
    add_classified: 'Lưu tin yêu thích thành công',
    delete_classified: 'Xóa tin yêu thích thành công',
    add_candidate: 'Lưu ứng viên yêu thích thành công',
    delete_candidate: 'Xóa ứng viên yêu thích thành công'
  },
  /** `3` - Category id cho `viec-lam/viec-tim-nguoi`. */
  catId: 3,
  filters: {
    field: {
      city: 'city_id',
      district: 'district_id',
      project: 'project_id',
      sort: 'sort',
      salary: 'salary',
      ward: 'ward_id',
      street: 'street_id',
      category_id: 'category_id',
      subcategory_id: 'subcategory_id',
      property_type: 'property_type'
    },
    code: {
      city: 'city',
      category: 'category'
    },
    input: {
      group: 'group'
    }
  },
  posting: {
    preview: 'preview',
    anonymous: 'is_anonymous',
    video: 'video_url',
    media: 'media',
    images: 'images',
    currency: 'currency',
    year: 'year',
    name: 'contact_name',
    phone: 'phone',
    title: 'title',
    list: 'list',
    number: 'number',
    body: 'body',
    price: 'price',
    city: 'city_id',
    project: 'project_id',
    multicheckbox: 'multicheckbox',
    data: {
      int: 'int',
      decima: 'decimal'
    },
    full_name: 'full_name',
    job_business_type: 'job_business_type'
  },
  input_type: {
    select: 'select',
    option: 'option',
    disable: 'disable',
    phone: 'phone',
    email: 'email',
    option_api: 'option_api',
    text: 'text',
    item: 'item',
    textarea: 'textarea',
    range: 'range',
    radio: 'radio',
    location: 'location',
    group: 'group',
    number: 'number',
    date_range: 'date_range',
    validate: 'validate',
    upload: 'upload',
    upload_avatar: 'upload_avatar',
    text_validate: 'text_validate',
    custom: 'custom',
    upload_files: 'upload_files',
    email_org: 'email_org'
  },
  input_name: {
    birth_year: 'birth_year',
    experience: 'experience'
  },
  otp: {
    type: {
      app: 1,
      sms: 2,
      email: 3
    }
  },
  upload: {
    image: {
      status: {
        waiting: 0,
        start: 1,
        success: 2,
        error: 3
      }
    }
  },
  candidates: 'candidates',
  /** Data options cho input. */
  dataSources: {
    job_config: 'job_config',
    is_ready: 'is_ready',
    has_experience: 'has_experience'
  },
  notify: {
    code: {
      candidate_apply: 'ung-vien-ung-tuyen'
    },
    action: {
      popup: 'popup',
      openNewTab: 'open-new-tab'
    },
    tabId: {
      common: 'common',
      candidate: 'candidate'
    }
  },
  jobServiceId: 7001,
  /** Site id `vieclam.net`. */
  siteId: 3,
  ga: {
    post_list_name: {
      special: 'Việc làm nổi bật',
      latest: 'Việc làm mới nhất',
      similar: 'Việc làm tương tự',
      listing: 'Việc làm đang tuyển'
    },
    user_type: {
      1: 'Cơ bản',
      2: 'Đồng',
      3: 'Bạc',
      4: 'Vàng',
      9: 'Đại lý'
    }
  },
  syscodes: {
    noExperienceId: 601
  },
  event: {
    connect: 'connect',
    error: 'error',
    notification: 'notification',
    join_room: 'join_room'
  },
  dateFormat: {
    serviceExpired: 'dd/MM/yyyy'
  },
  authType: {
    jobseeker: 'jobseeker',
    employer: 'employer'
  },
  broadcastChannel: {
    logout: 'logout'
  },
  badgeServicesManager: {
    // Tuyển gấp từ muabannet.
    8: {
      label: 'Tuyển gấp',
      background: '#078959'
    },
    // TopAds từ muabannet.
    16: {
      label: 'Top Ads',
      background: '#BF1D28'
    },
    // Tuyển gấp từ vieclamnet.
    7008: {
      label: 'Tuyển gấp',
      background: '#078959'
    },
    // TopAds từ vieclamnet.
    7016: {
      label: 'Top Ads',
      background: '#BF1D28'
    }
  },
  reviewStatus: {
    waiting: 1000,
    approved: 1001,
    rejected: 1002
  },
  maxGetTracking: 10,
  trackingIntervals: 10 * 1000, // 10s.
  typeInputPopup: {
    tick: 'tick',
    radio: 'radio',
    checkbox: 'checkbox'
  },
  upService: { id: 7002, name: 'Đẩy tin Vieclamnet' },
  post_detail: {
    service_end: 'Tin đăng đã hết hạn, không thể ứng tuyển/liên hệ'
  },
  status_cv: {
    new: 'new_cv',
    old: 'old_cv',
    // for create-jobseeker
    old_for_create: 'old_for_create'
  },
  serviceIds: {
    buyCandidate: 7001,
    display: 7004,
    topads: 7016,
    urgent: 7008
  },
  mbnServiceIds: {
    RV: 128,
    VIP3: 1,
    VIP2: 2,
    VIP3: 4,
    VIPS: 8,
    SPTOP: 16
  },
  sourceId: {
    mbn: 0,
    vln: 3
  },
  manage_listing: {
    keyCode: {
      upFree: 'up_free_now',
      upBuy: 'up_buy',
      upHistory: 'up_history',
      upNow: 'up_now',
      hide: 'hide',
      show: 'show',
      edit: 'edit',
      service: 'service',
      extend: 'extend',
      manage: 'manage'
    }
  },
  posting_categories: {
    find_job: 101,
    // Viêc làm
    category_id: 2,
    // Việc tìm người
    subcategory_id: 3
  },
  job_business_type: {
    personal: {
      name: 'Cá nhân',
      code: 900
    },
    business: {
      name: 'Doanh nghiệp',
      code: 901
    }
  },
  default_category_list: ['category_id', 'subcategory_id', 'property_type'],
  status_business: {
    field: 'organization_status',
    status_value: {
      // Chưa xác thực hoặc vi phạm.
      reject: 1,
      // Chờ duyệt
      waiting: 2,
      //  Đã duyệt
      approved: 3,
      // org_level >= 2
      is_business: 4
    }
  },
  organization_types: [
    {
      id: 1,
      label: 'Doanh nghiệp',
      icon: 'default-logo-business'
    },
    {
      id: 2,
      label: 'Hộ kinh doanh',
      icon: 'default-logo-business-household'
    }
  ],
  verify_status: [
    { id: 1, name: '', bgColor: 'none' },
    { id: 2, name: '', bgColor: 'none' },
    { id: 5, name: '', bgColor: 'none' },
    { id: 4, name: '', bgColor: 'none' },
    { id: 3, name: 'Cần xác thực', bgColor: '#FFE880' }
  ],
  verify_status_ids: {
    waiting_approved: 1,
    approved: 2,
    waiting_verify: 3,
    error: 4,
    verified: 5
  },
  refer_type: {
    logo: 1,
    attachments: 2
  },
  tracking_contact_type: { call: 0, chat: 1, login: 2 },
  business_types: [
    { id: 1, name: 'Đối tác tuyển dụng' },
    { id: 2, name: 'Doanh nghiệp khác' }
  ],
  business_sort_types: [
    { id: 0, name: 'Tin mới nhất' },
    { id: 2, name: 'Tin nhiều nhất' },
    { id: 1, name: 'Đối tác' },
    { id: 3, name: 'Quy mô' }
  ]
};
