import { Constant } from '@/resources';
import { getBirthYears } from '@/utils/common';

export const applyJobConfig = [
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
    label: 'Một vài thông tin về bạn?',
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
        id: 5,
        label: 'Giới tính',
        input_type: 'item',
        is_required: true,
        name: 'gender',
        message: 'giới tính',
        dataSources: { from: Constant.dataSources.job_config, name: 'gender' }
      },
      {
        id: 11,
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
  {
    id: 101,
    label: 'Mô tả về kinh nghiệm làm việc?',
    block: 'detail',
    items: [
      {
        id: 7,
        label: 'Ngành nghề',
        input_type: 'option_api',
        is_required: true,
        name: 'job_types',
        dataSources: { from: 'job_config', name: 'job_types' },
        message: 'ngành nghề bạn quan tâm',
        multiple: true,
        disabled: true
      },
      {
        id: 8,
        label: 'Số năm kinh nghiệm',
        input_type: 'item',
        is_required: true,
        name: 'experience',
        message: 'số năm kinh nghiệm',
        dataSources: {
          from: Constant.dataSources.job_config,
          name: 'experience'
        }
      },
      {
        id: 9,
        label: 'Trình độ học vấn của bạn là gì?',
        input_type: 'item',
        is_required: true,
        name: 'education',
        message: 'trình độ học vấn',
        dataSources: {
          from: Constant.dataSources.job_config,
          name: 'education'
        }
      },
      {
        id: 10,
        label: 'Mô tả thêm',
        input_type: 'textarea',
        is_required: false,
        name: 'about',
        max_length: 2000,
        is_max_length: true,
        moreDescs: ['Nhập kinh nghiệm làm việc', 'Thêm mong muốn về việc làm']
      }
    ]
  },
  {
    id: 102,
    label: 'Nhà tuyển dụng có thể liên hệ thông qua?',
    block: 'contact',
    items: [
      {
        id: 2,
        label: 'Số điện thoại',
        input_type: 'validate',
        is_required: true,
        name: 'phone',
        placeholder: 'Thêm số điện thoại',
        message: 'số điện thoại',
        max_length: '10',
        is_max_length: true
      },
      {
        id: 3,
        label: 'Email',
        input_type: 'validate',
        is_required: false,
        name: 'email',
        max_length: '150',
        is_max_length: true,
        placeholder: 'Thêm email'
      }
    ]
  }
];

export const editExistInfoConfig = [
  {
    id: 100,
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
        id: 4,
        label: 'Giới tính',
        input_type: 'item',
        is_required: true,
        name: 'gender',
        message: 'giới tính',
        dataSources: { from: Constant.dataSources.job_config, name: 'gender' }
      },
      {
        id: 5,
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
  {
    id: 101,
    label: 'Bạn đang tìm công việc như thế nào?',
    block: 'benefits',
    items: [
      {
        id: 1,
        label: 'Ngành nghề bạn quan tâm',
        input_type: 'option_api',
        is_required: true,
        name: 'job_types',
        tooltip: 'Có thể cập nhật thêm ngành nghề của tin đăng muốn ứng tuyển',
        dataSources: { from: 'job_config', name: 'job_types' },
        message: 'ngành nghề bạn quan tâm',
        multiple: true,
        maxOptions: 5
      },
      {
        id: 2,
        label: 'Loại hình công việc',
        input_type: 'option_api',
        is_required: false,
        name: 'contract_type',
        dataSources: { from: 'job_config', name: 'job_contract_type' },
        message: 'loại hình công việc'
      },
      {
        id: 3,
        label: 'Hình thức trả lương',
        input_type: 'option_api',
        is_required: false,
        name: 'salary_type',
        dataSources: { from: 'job_config', name: 'job_salary_type' },
        message: 'hình thức trả lương'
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
        is_required: false,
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
    id: 102,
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
        is_required: false,
        name: 'skills',
        max_length: 2000,
        is_max_length: true
      }
    ]
  },
  {
    id: 103,
    label: 'Thông tin liên hệ',
    block: 'contact',
    tip: 'Nhà tuyển dụng có thể liên hệ với bạn qua cách này',
    items: [
      {
        id: 2,
        label: 'Số điện thoại',
        input_type: 'validate',
        is_required: true,
        name: 'phone',
        placeholder: 'Thêm số điện thoại',
        message: 'số điện thoại',
        max_length: '10',
        is_max_length: true
      },
      {
        id: 3,
        label: 'Email',
        input_type: 'text',
        is_required: false,
        name: 'email',
        max_length: '150',
        is_max_length: true,
        placeholder: 'Thêm email'
      }
    ]
  }
];
