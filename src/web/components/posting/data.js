export const DATA_POSTING = {
  groups: [
    {
      id: 21,
      code: 'job_base_info',
      name: 'Thông tin chung',
      step: 1,
      auto_next: false,
      site_id: 3,
      fields: [1098, 1007, 1100, 1129, 1102, 1004, 1005]
    },
    {
      id: 22,
      code: 'job_request',
      name: 'Yêu cầu chung',
      step: 2,
      auto_next: false,
      site_id: 3,
      fields: [1101, 1111, 1112, 1118, 1105, 1103, 1109, 1110, 1108]
    },
    {
      id: 23,
      code: 'job_content',
      name: 'Nội dung tin đăng',
      step: 3,
      auto_next: false,
      site_id: 3,
      fields: [1008, 1012]
    },
    {
      id: 24,
      code: 'job_benefits',
      name: 'Đãi ngộ',
      step: 4,
      auto_next: false,
      site_id: 3,
      fields: [1128]
    },
    {
      id: 25,
      code: 'job_contact',
      name: 'Thông tin liên hệ',
      step: 5,
      auto_next: false,
      site_id: 3,
      fields: [1011, 1010]
    }
  ],
  items: {
    1004: {
      id: 1004,
      name: 'city_id',
      label: 'Tỉnh/Thành',
      placeholder: 'Nhập để tìm tỉnh thành',
      tooltip: '',
      data_type: 'int',
      input_type: 'list',
      width: 50,
      is_editable: false,
      sort: 6,
      ds: {
        code: 'city',
        api: true
      },
      parent_id: 0,
      text_filter: true,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 1,
      description: 'Địa điểm làm việc',
      dependents: [1005]
    },
    1005: {
      id: 1005,
      name: 'district_id',
      label: 'Quận/Huyện',
      placeholder: 'Quận/Huyện',
      tooltip: '',
      data_type: 'int',
      input_type: 'list',
      width: 50,
      is_editable: false,
      sort: 7,
      ds: {
        code: 'city',
        api: true
      },
      parent_id: 1004,
      text_filter: true,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 1
    },
    1007: {
      id: 1007,
      name: 'title',
      label: 'Tiêu đề tin đăng',
      placeholder: 'Tiêu đề',
      tooltip:
        'Lưu ý:\n- Gõ tiếng Việt có dấu\n- Không chèn giá và số điện thoại ở tiêu đề',
      data_type: 'string',
      input_type: 'text',
      min_length: 30,
      max_length: 70,
      is_editable: true,
      sort: 2,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: true,
      is_max_length: true,
      is_pattern: false,
      is_hidden: false,
      step: 1,
      description: 'Bạn đang muốn tuyển dụng vị trí nào?'
    },
    1008: {
      id: 1008,
      name: 'body',
      label: 'Mô tả công việc',
      placeholder: 'Mô tả',
      tooltip: '',
      suggest:
        '<span>Mô tả cụ thể công việc cần làm theo yêu cầu tuyển dụng</span>\n<br />\n<span>Lưu ý: Mỗi tin đăng chỉ được đăng tuyển 1 vị trí</span>',
      data_type: 'string',
      input_type: 'textarea',
      min_length: 70,
      max_length: 2000,
      is_editable: true,
      sort: 18,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: true,
      is_max_length: true,
      is_pattern: false,
      is_hidden: false,
      step: 3,
      description: 'Thông tin đầy đủ giúp ứng viên hiểu rõ hơn về công việc này'
    },
    1010: {
      id: 1010,
      name: 'phone',
      label: 'Số điện thoại',
      placeholder: 'Điện thoại',
      tooltip: '',
      data_type: 'string',
      input_type: 'text_readonly',
      min_length: 10,
      max_length: 10,
      is_editable: true,
      sort: 21,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 4
    },
    1011: {
      id: 1011,
      name: 'contact_name',
      label: 'Người liên hệ',
      placeholder: 'Người liên hệ',
      tooltip: '',
      data_type: 'string',
      input_type: 'text_readonly',
      max_length: 150,
      is_editable: true,
      sort: 20,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 4
    },
    1012: {
      id: 1012,
      name: 'images',
      label: 'Hình ảnh nơi làm việc giúp thu hút ứng viên tới 80%',
      placeholder: 'Hình ảnh',
      tooltip: '',
      data_type: 'image[]',
      input_type: 'upload',
      is_editable: true,
      sort: 19,
      parent_id: 0,
      text_filter: false,
      is_required: false,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 3
    },
    1098: {
      id: 1098,
      name: 'job_business_type',
      label: 'Bạn là',
      placeholder: 'Bạn là',
      tooltip: '',
      data_type: 'int',
      input_type: 'shortlist',
      is_editable: true,
      sort: 1,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 1,
      options: [
        {
          id: 900,
          name: 'Cá nhân'
        },
        {
          id: 901,
          name: 'Công ty'
        }
      ]
    },
    1100: {
      id: 1100,
      name: 'job_types',
      label: 'Ngành nghề',
      placeholder: 'Ngành nghề',
      tooltip: '',
      data_type: 'int[]',
      input_type: 'list',
      width: 50,
      is_editable: true,
      sort: 3,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 1,
      options: [
        {
          id: 14,
          name: 'Bán hàng tại quầy'
        },
        {
          id: 15,
          name: 'Bảo vệ'
        },
        {
          id: 4000,
          name: 'Bốc vác'
        },
        {
          id: 4009,
          name: 'Buồng phòng'
        },
        {
          id: 179,
          name: 'Các ngành nghề khác'
        },
        {
          id: 184,
          name: 'Cắt tóc, gội đầu'
        },
        {
          id: 12,
          name: 'Chăm sóc khách hàng'
        },
        {
          id: 3037,
          name: 'Công nhân'
        },
        {
          id: 4004,
          name: 'Công nhân dệt may'
        },
        {
          id: 4007,
          name: 'Công nhân điện và điện tử'
        },
        {
          id: 4005,
          name: 'Công nhân thời vụ'
        },
        {
          id: 4006,
          name: 'Công nhân thực phẩm và đồ uống'
        },
        {
          id: 18,
          name: 'Đầu bếp'
        },
        {
          id: 17,
          name: 'Giao chở hàng'
        },
        {
          id: 182,
          name: 'Giúp việc, tạp vụ'
        },
        {
          id: 8,
          name: 'Hành chính nhân sự'
        },
        {
          id: 5,
          name: 'Kế toán'
        },
        {
          id: 3076,
          name: 'Kho, đóng gói'
        },
        {
          id: 11,
          name: 'Kinh doanh'
        },
        {
          id: 180,
          name: 'Lao động phổ thông khác'
        },
        {
          id: 3072,
          name: 'Lễ tân'
        },
        {
          id: 16,
          name: 'May mặc, giầy da'
        },
        {
          id: 185,
          name: 'Nhân viên massage'
        },
        {
          id: 3100,
          name: 'Nhân viên phục vụ'
        },
        {
          id: 3074,
          name: 'PG'
        },
        {
          id: 3070,
          name: 'Pha chế'
        },
        {
          id: 4003,
          name: 'Phụ bếp'
        },
        {
          id: 4001,
          name: 'Phụ xe'
        },
        {
          id: 3069,
          name: 'Spa'
        },
        {
          id: 183,
          name: 'Tài xế, lái xe'
        },
        {
          id: 3071,
          name: 'Telesale'
        },
        {
          id: 3017,
          name: 'Thợ cơ khí'
        },
        {
          id: 181,
          name: 'Thợ điện nước'
        },
        {
          id: 3067,
          name: 'Thợ làm nails'
        },
        {
          id: 3068,
          name: 'Thợ mộc'
        },
        {
          id: 3073,
          name: 'Thợ ô tô, xe máy'
        },
        {
          id: 4002,
          name: 'Thợ sơn'
        },
        {
          id: 3018,
          name: 'Thợ xây dựng'
        },
        {
          id: 3066,
          name: 'Thu ngân'
        },
        {
          id: 7,
          name: 'Trình dược viên'
        }
      ]
    },
    1101: {
      id: 1101,
      name: 'contract_type',
      label: 'Loại hình công việc',
      placeholder: 'Loại hình công việc',
      tooltip: '',
      data_type: 'int',
      input_type: 'list',
      is_editable: true,
      sort: 7,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 2,
      description: 'Bạn có những yêu cầu gì đối với ứng viên?',
      options: [
        {
          id: 500,
          name: 'Toàn thời gian'
        },
        {
          id: 501,
          name: 'Bán thời gian'
        },
        {
          id: 502,
          name: 'Theo hợp đồng/Tư vấn'
        },
        {
          id: 503,
          name: 'Theo sản phẩm/Làm tại nhà'
        },
        {
          id: 504,
          name: 'Làm theo ca'
        },
        {
          id: 505,
          name: 'Thực tập'
        },
        {
          id: 507,
          name: 'Thời vụ'
        },
        {
          id: 506,
          name: 'Khác'
        }
      ]
    },
    1102: {
      id: 1102,
      name: 'vacancies',
      label: 'Số lượng tuyển dụng',
      placeholder: 'Số lượng tuyển dụng',
      tooltip: '',
      data_type: 'int',
      input_type: 'spin',
      min_value: 1,
      max_value: 1000,
      is_editable: true,
      sort: 5,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: true,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 1
    },
    1103: {
      id: 1103,
      name: 'experience',
      label: 'Kinh nghiệm',
      placeholder: 'Kinh nghiệm',
      tooltip: '',
      data_type: 'int',
      input_type: 'radio',
      width: 50,
      is_editable: true,
      sort: 12,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 2,
      options: [
        {
          id: 601,
          name: '< 1 năm'
        },
        {
          id: 602,
          name: '1-2 năm'
        },
        {
          id: 603,
          name: '2-3 năm'
        },
        {
          id: 604,
          name: '3-5 năm'
        },
        {
          id: 605,
          name: 'Trên 5 năm'
        },
        {
          id: 607,
          name: 'Không yêu cầu'
        }
      ]
    },
    1105: {
      id: 1105,
      name: 'education',
      label: 'Trình độ học vấn',
      placeholder: 'Trình độ học vấn',
      tooltip: '',
      data_type: 'int',
      input_type: 'radio',
      width: 50,
      is_editable: true,
      sort: 11,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 2,
      options: [
        {
          id: 510,
          name: 'Trung học'
        },
        {
          id: 511,
          name: 'Trung cấp/Nghề'
        },
        {
          id: 512,
          name: 'Cao đẳng'
        },
        {
          id: 513,
          name: 'Đại học'
        },
        {
          id: 514,
          name: 'Sau đại học'
        },
        {
          id: 515,
          name: 'Khác'
        }
      ]
    },
    1108: {
      id: 1108,
      name: 'salary_type',
      label: 'Hình thức trả lương',
      placeholder: 'Hình thức trả lương',
      tooltip: '',
      data_type: 'int',
      input_type: 'list',
      is_editable: true,
      sort: 15,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 2,
      options: [
        {
          id: 611,
          name: 'Theo tháng'
        },
        {
          id: 612,
          name: 'Theo ngày'
        },
        {
          id: 613,
          name: 'Theo giờ'
        },
        {
          id: 614,
          name: 'Lương khoán'
        }
      ]
    },
    1109: {
      id: 1109,
      name: 'min_salary',
      label: 'Mức lương tối thiểu',
      placeholder: 'Lương tối thiểu',
      tooltip: '',
      data_type: 'int',
      input_type: 'number',
      min_value: 10000,
      max_value: 200000000,
      width: 50,
      is_editable: true,
      sort: 13,
      parent_id: 0,
      text_filter: false,
      is_required: false,
      is_min_value: true,
      is_max_value: true,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 2
    },
    1110: {
      id: 1110,
      name: 'max_salary',
      label: 'Mức lương tối đa',
      placeholder: 'Lương tối đa',
      tooltip: '',
      data_type: 'int',
      input_type: 'number',
      min_value: 10000,
      max_value: 200000000,
      width: 50,
      is_editable: true,
      sort: 14,
      parent_id: 0,
      text_filter: false,
      is_required: false,
      is_min_value: true,
      is_max_value: true,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 2
    },
    1111: {
      id: 1111,
      name: 'min_age',
      label: 'Độ tuổi tối thiểu',
      placeholder: 'Độ tuổi tối thiểu',
      tooltip: '',
      data_type: 'int',
      input_type: 'number',
      min_value: 18,
      max_value: 85,
      width: 50,
      is_editable: true,
      sort: 8,
      parent_id: 0,
      text_filter: false,
      is_required: false,
      is_min_value: true,
      is_max_value: true,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 2
    },
    1112: {
      id: 1112,
      name: 'max_age',
      label: 'Độ tuổi tối đa',
      placeholder: 'Độ tuổi tối đa',
      tooltip: '',
      data_type: 'int',
      input_type: 'number',
      min_value: 18,
      max_value: 85,
      width: 50,
      is_editable: true,
      sort: 9,
      parent_id: 0,
      text_filter: false,
      is_required: false,
      is_min_value: true,
      is_max_value: true,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 2
    },
    1118: {
      id: 1118,
      name: 'gender',
      label: 'Giới tính',
      placeholder: 'Giới tính',
      tooltip: '',
      data_type: 'int',
      input_type: 'radio',
      width: 50,
      is_editable: true,
      sort: 10,
      parent_id: 0,
      text_filter: false,
      is_required: true,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 2,
      options: [
        {
          id: 523,
          name: 'Không yêu cầu'
        },
        {
          id: 524,
          name: 'Nam'
        },
        {
          id: 525,
          name: 'Nữ'
        }
      ]
    },
    1126: {
      id: 1126,
      name: 'skills',
      label: 'Yêu cầu ứng viên',
      placeholder: 'Chứng chỉ, kỹ năng',
      tooltip: '',
      suggest:
        '<span>Mô tả cụ thể các yêu cầu ứng viên về:</span>\n<ul style="margin: 0">\n<li>Kỹ năng, kinh nghiệm</li>\n<li>Đặc điểm, tính cách</li>\n</ul>',
      data_type: 'string',
      input_type: 'textarea',
      max_length: 2000,
      is_editable: true,
      sort: 16,
      parent_id: 0,
      text_filter: false,
      is_required: false,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: true,
      is_pattern: false,
      is_hidden: false,
      step: 3,
      description: 'Thông tin đầy đủ giúp ứng viên hiểu rõ hơn về công việc này'
    },
    1128: {
      id: 1128,
      name: 'benefits',
      label: 'Đãi ngộ',
      placeholder: 'Đãi ngộ',
      tooltip: '',
      suggest:
        'Tin đăng của bạn được hiển thị thêm những Đãi ngộ hấp dẫn của công việc. Cung cấp thêm thông tin để chúng tôi giúp bạn nổi bật hơn nhé!',
      suggests: [
        {
          id: 1,
          name: 'Môi trường chuyên nghiệp'
        },
        {
          id: 2,
          name: 'Cơ hội thăng tiến cao'
        },
        {
          id: 3,
          name: 'Đào tạo & phát triển'
        },
        {
          id: 4,
          name: 'Lương thưởng cạnh tranh'
        },
        {
          id: 5,
          name: 'Thưởng KPI hằng tháng'
        },
        {
          id: 6,
          name: 'Tăng lương định kỳ'
        },
        {
          id: 7,
          name: 'Khóa học chuyên môn'
        },
        {
          id: 8,
          name: 'Hỗ trợ ăn trưa - gửi xe'
        },
        {
          id: 9,
          name: 'Bảo hiểm đầy đủ'
        },
        {
          id: 10,
          name: 'Phúc lợi sinh nhật - hiếu hỉ'
        },
        {
          id: 11,
          name: 'Làm việc linh hoạt'
        },
        {
          id: 12,
          name: 'Nghỉ phép theo thâm niên'
        },
        {
          id: 13,
          name: 'Giao dự án thực tế'
        },
        {
          id: 14,
          name: 'Văn hóa thân thiện'
        },
        {
          id: 15,
          name: 'Lộ trình nghề nghiệp rõ ràng'
        }
      ],
      data_type: 'string',
      input_type: 'textmulti',
      input_count: 3,
      max_length: 2000,
      is_editable: true,
      sort: 17,
      parent_id: 0,
      text_filter: false,
      is_required: false,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: true,
      is_pattern: false,
      is_hidden: false,
      step: 3
    },
    1129: {
      id: 1129,
      name: 'submission_expired',
      label: 'Hạn nộp hồ sơ',
      placeholder: 'Hạn nộp hồ sơ',
      tooltip: '',
      data_type: 'date',
      input_type: 'date',
      width: 50,
      is_editable: true,
      sort: 4,
      parent_id: 0,
      text_filter: false,
      is_required: false,
      is_min_value: false,
      is_max_value: false,
      is_min_length: false,
      is_max_length: false,
      is_pattern: false,
      is_hidden: false,
      step: 1
    }
  },
  fields: {
    phone: 1010,
    contact_name: 1011,
    images: 1012,
    body: 1008,
    benefits: 1128,
    skills: 1126,
    salary_type: 1108,
    max_salary: 1110,
    min_salary: 1109,
    experience: 1103,
    city_id: 1004,
    education: 1105,
    gender: 1118,
    max_age: 1112,
    min_age: 1111,
    contract_type: 1101,
    district_id: 1005,
    title: 1007,
    submission_expired: 1129,
    job_types: 1100,
    job_business_type: 1098,
    vacancies: 1102
  },
  param_dics: {
    job_types: {
      label: 'Ngành nghề',
      pos: {
        x: '596',
        y: '1226'
      }
    }
  },
  param_functions:
    'function (model) {const parameters = [];for (const key in this.param_dics){let item = model[key](this.param_dics[key].label, this.param_dics[key].pos);parameters.push(item);}return parameters;}'
};
