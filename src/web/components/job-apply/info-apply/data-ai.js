import { Constant } from '@/resources';
import { getBirthYears } from '@/utils/common';

export const applyJobConfigAI = [
  {
    id: 103,
    label: 'Ảnh đại diện hồ sơ',
    block: 'image',
    items: [
      {
        id: 1,
        label: '',
        input_type: 'upload_avatar',
        is_required: false,
        name: 'avatar'
      }
    ],
    description_ai: 'Thêm thông tin cá nhân của bạn?'
  },
  {
    id: 100,
    label: 'Một vài thông tin về bạn?',
    block: 'information',
    is_required: true,
    items: [
      {
        id: 1,
        label: 'Họ và tên',
        input_type: 'text',
        is_required: true,
        name: 'full_name',
        max_length: '150',
        is_max_length: true,
        message: 'họ và tên'
      },
      {
        id: 4,
        label: 'Năm sinh',
        input_type: 'option',
        is_required: true,
        name: 'birth_year',
        is_search: true,
        message: 'năm sinh',
        options: getBirthYears()
      },
      {
        id: 5,
        label: '',
        input_type: 'radio',
        is_required: true,
        name: 'gender',
        message: 'giới tính',
        dataSources: { from: Constant.dataSources.job_config, name: 'gender' }
      },
      {
        id: 9,
        label: 'Trình độ học vấn của bạn là gì?',
        input_type: 'option_api',
        is_required: true,
        name: 'education',
        message: 'trình độ học vấn',
        dataSources: {
          from: Constant.dataSources.job_config,
          name: 'education'
        },
        show_required: true
      },

      {
        id: 8,
        label: 'Số năm kinh nghiệm',
        input_type: 'option_api',
        is_required: true,
        name: 'experience',
        message: 'số năm kinh nghiệm',
        dataSources: {
          from: Constant.dataSources.job_config,
          name: 'experience'
        },
        show_required: true
      },

      {
        id: 11,
        label: 'Tình trạng hiện tại của bạn là gì?',
        input_type: 'radio',
        is_required: true,
        name: 'is_ready',
        message: 'tình trạng hiện tại',
        defaultValue: true,
        options: [
          {
            id: 1,
            name: 'Sẵn sàng đi làm ngay',
            value: true
          },
          {
            id: 2,
            name: 'Cần thêm thời gian chuẩn bị',
            value: false
          }
        ]
      }
    ]
  },
  {
    id: 104,
    label: 'Mô tả bản thân',
    block: 'skills',
    description_ai:
      'Thêm các mô tả mong muốn về bản thân và kinh nghiệm? (Có thể bỏ qua)',
    items: [
      {
        id: 10,
        input_type: 'textarea',
        is_required: false,
        name: 'about',
        max_length: 2000,
        is_max_length: true,

        moreDescs: {
          items: [
            'Tính cách',
            'Ưu điểm bản thân',
            'Kinh nghiệm làm việc trước đây'
          ]
        }
      }
    ]
  },
  // {
  //   id: 101,
  //   label: 'Mô tả về kinh nghiệm làm việc?',
  //   block: 'detail',
  //   items: [
  //     {
  //       id: 7,
  //       label: 'Ngành nghề',
  //       input_type: 'option_api',
  //       is_required: true,
  //       name: 'job_types',
  //       dataSources: { from: 'job_config', name: 'job_types' },
  //       message: 'ngành nghề bạn quan tâm',
  //       multiple: true,
  //       disabled: true
  //     }
  //   ]
  // },

  {
    id: 102,
    label: 'Nhà tuyển dụng có thể liên hệ thông qua?',
    block: 'contact',
    description_ai: 'Xác thực số điện thoại để nhà tuyển dụng có thể liên hệ?',
    is_required: true,
    items: [
      {
        id: 2,
        label: 'Số điện thoại',
        input_type: 'phone',
        is_required: true,
        name: 'phone',
        placeholder: 'Thêm số điện thoại',
        message: 'số điện thoại',
        max_length: '10',
        is_max_length: true,
        disabledWhenHasValue: true
      },
      {
        id: 3,
        label: 'Email',
        input_type: 'email',
        is_required: false,
        name: 'email',
        max_length: '150',
        is_max_length: true,
        placeholder: 'Thêm email'
      }
    ]
  }
];
