import { Constant } from '@/resources';
import { getBirthYears } from '@/utils/common';

export const stepApplyJobConfigAI = [
  {
    id: 1,
    input: {
      description:
        'Nhà tuyển dụng sẽ liên hệ bạn qua cách này. Nhập và xác thực các thông tin sau:',
      items: [
        {
          id: 102,
          block: 'contact',
          items: [
            {
              id: 2,
              label: 'Nhập số điện thoại',
              input_type: 'phone',
              is_required: true,
              name: 'phone',
              placeholder: 'Số điện thoại',
              message: 'số điện thoại',
              max_length: '10',
              is_max_length: true,
              disabledWhenHasValue: true
            },
            {
              id: 3,
              label: 'Thêm email',
              input_type: 'email',
              is_required: true,
              name: 'email',
              max_length: '150',
              is_max_length: true,
              placeholder: 'Email'
            }
          ]
        }
      ]
    }
  },
  {
    id: 2,
    input: {
      items: [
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
          ]
        },
        {
          id: 100,
          label: 'Một vài thông tin về bạn',
          block: 'information',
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
              id: 9,
              label: 'Chọn trình độ học vấn',
              input_type: 'option_api',
              is_required: true,
              name: 'education',
              message: 'trình độ học vấn',
              dataSources: {
                from: Constant.dataSources.job_config,
                name: 'education'
              },
              show_required: true,
              auto_ai: true
            },

            {
              id: 8,
              label: 'Chọn kinh nghiệm làm việc',
              input_type: 'option_api',
              is_required: true,
              name: 'experience',
              message: 'kinh nghiệm làm việc',
              dataSources: {
                from: Constant.dataSources.job_config,
                name: 'experience'
              },
              show_required: true,
              auto_ai: true
            }
          ]
        },
        {
          id: 105,
          label: 'Khu vực muốn làm việc',
          block: 'locations',
          is_required: true,
          items: [
            {
              id: 12,
              specialLabel: 'Khu vực muốn làm việc',
              label: 'Tỉnh/thành',
              input_type: 'location',
              is_required: true,
              name: 'cities',
              message: 'Tỉnh/thành',
              fieldAfter: 'districts'
            },

            {
              id: 13,
              label: 'Quận/huyện',
              input_type: 'location',
              is_required: true,
              name: 'districts',
              message: 'Quận/huyện',
              multiple: true,
              maxOptions: 3,
              dependOn: 'cities'
            },
            {
              id: 5,
              label: 'Giới tính',
              input_type: 'radio',
              is_required: true,
              name: 'gender',
              message: 'giới tính',
              dataSources: {
                from: Constant.dataSources.job_config,
                name: 'gender'
              }
            },
            {
              id: 11,
              label: 'Tình trạng hiện tại',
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
          items: [
            {
              id: 10,
              input_type: 'textarea',
              is_required: false,
              name: 'skills',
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
        }
      ]
    }
  }
];
