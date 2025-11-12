import { Constant } from '@/resources';
import { getBirthYears } from '@/utils/common';

export const createJobseekerConfig = [
  {
    id: 1,
    tip: 'Hồ sơ việc làm sẽ giúp bạn tiếp cận tới hàng nghìn nhà tuyển dụng trên Vieclam.net',
    input: {
      label: 'Đầu tiên, mô tả một vài thông tin về bạn',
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
          id: 2,
          label: 'Năm sinh',
          input_type: 'option',
          is_required: true,
          name: 'birth_year',
          is_search: true,
          message: 'năm sinh',
          options: getBirthYears()
        },
        {
          id: 3,
          label: 'Giới tính của bạn là?',
          input_type: 'item',
          is_required: true,
          name: 'gender',
          message: 'giới tính',
          dataSources: { from: Constant.dataSources.job_config, name: 'gender' }
        },
        {
          id: 4,
          label: 'Trình độ học vấn của bạn là gì?',
          input_type: 'item',
          is_required: true,
          name: 'education',
          message: 'trình độ học vấn',
          dataSources: {
            from: Constant.dataSources.job_config,
            name: 'education'
          }
        }
      ]
    },
    showNextButton: true,
    showRequiredTip: true
  },
  {
    id: 2,
    input: {
      label: 'Bạn đang tìm công việc như thế nào?',
      block: 'benefits',
      tip: 'Mô tả nhu cầu giúp nhà tuyển dụng phù hợp kết nối với bạn nhanh chóng. Đảm bảo quyền lời của mình',
      items: [
        {
          id: 1,
          label: 'Ngành nghề bạn quan tâm',
          input_type: 'option_api',
          is_required: true,
          name: 'job_types',
          dataSources: {
            from: Constant.dataSources.job_config,
            name: 'job_types'
          },
          message: 'ngành nghề bạn quan tâm',
          multiple: true,
          maxOptions: 5
        },

        {
          id: 2,
          label: 'Loại hình công việc',
          input_type: 'option_api',
          is_required: true,
          name: 'contract_type',
          dataSources: {
            from: Constant.dataSources.job_config,
            name: 'job_contract_type'
          },
          message: 'loại hình công việc'
        },
        {
          id: 3,
          specialLabel: 'Khu vực muốn làm việc',
          label: 'Tỉnh/thành',
          input_type: 'location',
          is_required: true,
          name: 'cities',
          message: 'Tỉnh/thành',
          fieldAfter: 'districts'
        },

        {
          id: 7,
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
          id: 4,
          specialLabel: 'Mức lương kỳ vọng là? (VND/ tháng)',
          label: 'Lương kỳ vọng',
          input_type: 'number',
          is_required: false,
          name: 'salary'
        },
        {
          id: 5,
          specialLabel: 'Bạn mong muốn nhận được quyền lợi?',
          label: 'Các quyền lợi mong muốn',
          input_type: 'option_api',
          is_required: true,
          name: 'benefit_ids',
          multiple: true,
          dataSources: {
            from: Constant.dataSources.job_config,
            name: 'benefits'
          }
        },
        {
          id: 6,
          label: 'Tình trạng hiện tại của bạn là gì?',
          input_type: 'item',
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
    showNextButton: true,
    showRequiredTip: true
  },
  {
    id: 3,
    input: {
      id: 101,
      label: 'Kinh nghiệm làm việc của bản thân?',
      block: 'experience',
      tip: 'Nhà tuyển dụng đưa ra quyết định lựa chọn nhanh hơn nhờ kinh nghiệm của bạn',
      items: [
        {
          id: 1,
          label: 'Bạn từng làm việc ở đâu chưa',
          input_type: 'radio',
          is_required: true,
          name: 'has_experience',
          message: 'nơi bạn từng làm việc',
          options: [
            { id: 1, name: 'Có, tôi có kinh nghiệm làm việc', value: true },
            { id: 2, name: 'Không, tôi không có kinh nghiệm', value: false }
          ]
        },
        {
          id: 8,
          label: 'Tổng số năm kinh nghiệm',
          input_type: 'item',
          is_required: true,
          name: 'experience',
          message: 'kinh nghiệm',
          dataSources: {
            from: Constant.dataSources.job_config,
            name: 'experience'
          }
        },
        {
          id: 10,
          specialLabel: 'Mô tả năng lực bản thân',
          label: 'Mô tả thêm',
          input_type: 'textarea',
          is_required: true,
          name: 'skills',
          max_length: 2000,
          is_max_length: true
        },
        {
          id: 2,
          input_type: 'group',
          name: 'experiences',
          label: 'Mô tả việc làm cũ',
          render_condition: { field: 'has_experience', value: true },
          items: [
            {
              id: 21,
              label: 'Tên nơi làm việc cũ',
              input_type: 'text',
              is_required: false,
              name: 'company_name',
              max_length: '150',
              is_max_length: true
            },
            {
              id: 24,
              input_type: 'date_range',
              is_required: false,
              name: 'date_range',
              start_date: {
                name: 'start_date',
                label: 'Ngày bắt đầu',
                maxLength: 7
              },
              end_date: {
                name: 'end_date',
                label: 'Ngày kết thúc',
                maxLength: 7
              }
            },
            {
              id: 22,
              label: 'Chức vụ(nếu có)',
              input_type: 'option_api',
              is_required: false,
              name: 'position',
              dataSources: {
                from: Constant.dataSources.job_config,
                name: 'jobseeker_position'
              },
              message: 'loại hình công việc'
            },
            {
              id: 23,
              label: 'Bạn phụ trách gì ở công việc này?',
              input_type: 'text',
              is_required: false,
              name: 'description',
              max_length: '200',
              is_max_length: true
            }
          ]
        }
      ]
    },
    showNextButton: true,
    showRequiredTip: true
  },
  {
    id: 4,
    type: 'upload',
    input: {
      label: 'Hình ảnh đại diện',
      block: 'avatar',
      tip: 'Hồ sơ có ảnh đại diện thật có tỉ lệ được chọn cao hơn so với các hồ sơ khác. Bạn có thể bỏ qua bước này',
      items: [
        {
          id: 1,
          label: '',
          tip: '',
          input_type: 'upload',
          is_required: false,
          name: 'avatar'
        }
      ]
    },
    hasFooter: false
  },
  {
    id: 5,
    input: {
      label: 'Thông tin liên hệ',
      block: 'contact',
      tip: 'Nhà tuyển dụng có thể liên hệ với bạn qua cách này',
      items: [
        {
          id: 2,
          label: 'Thêm số điện thoại',
          input_type: 'phone',
          is_required: true,
          name: 'phone',
          message: 'số điện thoại',
          max_length: '10',
          is_max_length: true
        },
        {
          id: 3,
          label: 'Thêm email',
          input_type: 'email',
          is_required: true,
          name: 'email',
          message: 'để nhận thông báo từ nhà tuyển dụng.',
          max_length: '150',
          is_max_length: true
        }
      ]
    },
    showNextButton: true
  }
];
