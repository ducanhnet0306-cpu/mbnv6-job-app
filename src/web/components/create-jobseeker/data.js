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
          label: 'Địa chỉ',
          input_type: 'text',
          is_required: true,
          name: 'address',
          max_length: '200',
          is_max_length: true
        },
        {
          id: 4,
          label: 'Giới tính của bạn là?',
          input_type: 'item',
          is_required: true,
          name: 'gender',
          message: 'giới tính',
          options: [
            {
              id: 524,
              name: 'Nam'
            },
            {
              id: 525,
              name: 'Nữ'
            },
            {
              id: 523,
              name: 'Không muốn tiết lộ'
            }
          ]
        },
        {
          id: 5,
          label: 'Trình độ học vấn của bạn là gì?',
          input_type: 'item',
          is_required: true,
          name: 'education',
          message: 'trình độ học vấn',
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
          dataSources: { from: 'job_config', name: 'job_types' },
          message: 'ngành nghề bạn quan tâm',
          multiple: true
        },
        {
          id: 3,
          label: 'Khu vực muốn làm việc',
          input_type: 'location',
          is_required: true,
          name: 'location'
        },
        {
          id: 2,
          label: 'Loại hình công việc',
          input_type: 'option_api',
          is_required: true,
          name: 'contract_type',
          dataSources: { from: 'job_config', name: 'job_contract_type' },
          message: 'loại hình công việc'
        },
        {
          id: 4,
          label: 'Mức lương kỳ vọng là? (theo tháng)',
          input_type: 'range',
          is_required: false,
          name: 'salary',
          from: { name: 'min_salary', label: 'Từ' },
          to: { name: 'max_salary', label: 'Đến' }
        },
        {
          id: 5,
          specialLabel: 'Bạn mong muốn nhận được quyền lợi?',
          label: 'Các quyền lợi mong muốn',
          input_type: 'text',
          is_required: false,
          name: 'benefits',
          max_length: '500',
          is_max_length: true
        },
        {
          id: 6,
          label: 'Tình trạng hiện tại của bạn là gì?',
          input_type: 'item',
          is_required: false,
          name: 'is_ready',
          message: 'tình trạng hiện tại',
          options: [
            {
              id: 1,
              name: 'Sẵn sàng đi làm ngay',
              value: true
            },
            {
              id: 2,
              name: 'Sẵn sàng, nhưng cần thời gian',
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
          is_required: false,
          name: 'has_experience',
          options: [
            { id: 1, name: 'Có, tôi có kinh nghiệm làm việc', value: true },
            { id: 2, name: 'Không, tôi không có kinh nghiệm', value: false }
          ]
        },
        {
          id: 2,
          input_type: 'group',
          label: 'Mô tả việc làm cũ',
          render_condition: { field: 'has_experience', value: true },
          items: [
            {
              id: 21,
              label: 'Tên nơi làm việc cũ',
              input_type: 'text',
              is_required: true,
              name: 'old_company',
              max_length: '150',
              is_max_length: true
            },
            {
              id: 22,
              label: 'Chức vụ ',
              input_type: 'option_api',
              is_required: true,
              name: 'old_position',
              dataSources: { from: 'job_config', name: 'jobseeker_position' },
              message: 'loại hình công việc'
            },
            {
              id: 23,
              label: 'Bạn phụ trách gì ở công việc này?',
              input_type: 'text',
              is_required: true,
              name: 'old_job_description',
              max_length: '200',
              is_max_length: true
            }
          ]
        },
        {
          id: 8,
          label: 'Số năm kinh nghiệm',
          input_type: 'item',
          is_required: true,
          name: 'experience',
          message: 'kinh nghiệm',
          options: [
            {
              id: 601,
              name: 'Không có'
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
              name: '5-10 năm'
            },
            {
              id: 606,
              name: '> 10 năm'
            }
          ]
        },
        {
          id: 10,
          specialLabel: 'Mô tả năng lực bản thân',
          label: 'Mô tả thêm',
          input_type: 'textarea',
          is_required: false,
          name: 'skills',
          max_length: 2000,
          is_max_length: true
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
    hasFooter: true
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
          is_required: false,
          name: 'email',
          max_length: '150',
          is_max_length: true
        }
      ]
    },
    showNextButton: true
  }
];
