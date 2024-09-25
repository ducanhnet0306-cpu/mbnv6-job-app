export const feedBackData = [
  {
    id: 111,
    name: 'Tin lặp lại nội dung'
  },
  {
    id: 112,
    name: 'Không liên lạc được với nhà tuyển dụng'
  },
  {
    id: 113,
    name: 'Nơi làm việc không chính xác'
  },
  {
    id: 114,
    name: 'Công việc không như mô tả'
  },
  {
    id: 115,
    name: 'Đã ngừng tuyển dụng'
  },
  {
    id: 116,
    name: 'Lý do khác'
  }
];

export const listInput = [
  {
    id: 100,
    description: '',
    item: [
      {
        id: 1,
        specialLabel: '',
        label: 'Mô tả',
        input_type: 'textarea',
        is_required: true,
        name: 'description',
        max_length: 2000,
        is_max_length: true,
        show_required: true
        // show_required_special: true
      }
    ]
  },
  {
    id: 101,
    description:
      'Cung cấp thêm thông tin để chúng tôi liên hệ với bạn khi cần thiết.',
    item: [
      {
        id: 2,
        label: 'Họ và tên',
        input_type: 'text',
        is_required: true,
        name: 'contact_name',
        max_length: '150',
        is_max_length: true,
        message: 'họ và tên'
      },
      {
        id: 3,
        label: 'Số điện thoại',
        input_type: 'text',
        is_required: true,
        name: 'phone',
        message: 'số điện thoại',
        max_length: '10',
        is_max_length: true
      },
      {
        id: 4,
        label: ' Email',
        input_type: 'email',
        is_required: false,
        name: 'email',
        max_length: '150',
        is_max_length: true
      }
    ]
  }
];
