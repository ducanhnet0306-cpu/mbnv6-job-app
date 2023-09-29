import { getBirthYears } from '@/utils/common';

export const applyJobConfig = [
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
        id: 6,
        label: 'Địa chỉ',
        input_type: 'text',
        is_required: false,
        name: 'address',
        max_length: '200',
        is_max_length: true
      },

      {
        id: 5,
        label: 'Giới tính',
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
        id: 11,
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
            name: 'Tôi cần thời gian chuẩn bị',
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
        input_type: 'disable',
        is_required: true,
        name: 'job_types'
      },
      {
        id: 8,
        label: 'Kinh nghiệm',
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
        id: 9,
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
        id: 3,
        label: 'Địa chỉ',
        input_type: 'text',
        is_required: false,
        name: 'address',
        max_length: '200',
        is_max_length: true
      },
      {
        id: 4,
        label: 'Giới tính',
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
        multiple: true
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
            name: 'Sẵn sàng, nhưng cần thời gian',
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
  {
    id: 103,
    label: 'Thông tin liên hệ',
    block: 'contact',
    tip: 'Nhà tuyển dụng có thể liên hệ với bạn qua cách này',
    items: [
      {
        id: 2,
        label: 'Số điện thoại',
        input_type: 'text',
        is_required: true,
        name: 'phone',
        placeholder: 'Số điện thoại',
        message: 'số điện thoại',
        max_length: '10',
        is_max_length: true,
        disabled: true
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
