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
        options: [
          {
            id: 2006,
            name: '2006'
          },
          {
            id: 2005,
            name: '2005'
          },
          {
            id: 2004,
            name: '2004'
          },
          {
            id: 2003,
            name: '2003'
          },
          {
            id: 2002,
            name: '2002'
          },
          {
            id: 2001,
            name: '2001'
          },
          {
            id: 2000,
            name: '2000'
          },
          {
            id: 1999,
            name: '1999'
          },
          {
            id: 1998,
            name: '1998'
          },
          {
            id: 1997,
            name: '1997'
          },
          {
            id: 1996,
            name: '1996'
          },
          {
            id: 1995,
            name: '1995'
          },
          {
            id: 1994,
            name: '1994'
          },
          {
            id: 1993,
            name: '1993'
          },
          {
            id: 1992,
            name: '1992'
          },
          {
            id: 1991,
            name: '1991'
          },
          {
            id: 1990,
            name: '1990'
          },
          {
            id: 1989,
            name: '1989'
          },
          {
            id: 1988,
            name: '1988'
          },
          {
            id: 1987,
            name: '1987'
          },
          {
            id: 1986,
            name: '1986'
          },
          {
            id: 1985,
            name: '1985'
          },
          {
            id: 1984,
            name: '1984'
          },
          {
            id: 1983,
            name: '1983'
          },
          {
            id: 1982,
            name: '1982'
          },
          {
            id: 1981,
            name: '1981'
          },
          {
            id: 1980,
            name: '1980'
          },
          {
            id: 1979,
            name: '1979'
          },
          {
            id: 1978,
            name: '1978'
          },
          {
            id: 1977,
            name: '1977'
          },
          {
            id: 1976,
            name: '1976'
          },
          {
            id: 1975,
            name: '1975'
          },
          {
            id: 1974,
            name: '1974'
          },
          {
            id: 1973,
            name: '1973'
          },
          {
            id: 1972,
            name: '1972'
          },
          {
            id: 1971,
            name: '1971'
          },
          {
            id: 1970,
            name: '1970'
          },
          {
            id: 1969,
            name: '1969'
          },
          {
            id: 1968,
            name: '1968'
          },
          {
            id: 1967,
            name: '1967'
          },
          {
            id: 1966,
            name: '1966'
          },
          {
            id: 1965,
            name: '1965'
          },
          {
            id: 1964,
            name: '1964'
          },
          {
            id: 1963,
            name: '1963'
          },
          {
            id: 1962,
            name: '1962'
          },
          {
            id: 1961,
            name: '1961'
          },
          {
            id: 1960,
            name: '1960'
          },
          {
            id: 1959,
            name: '1959'
          },
          {
            id: 1958,
            name: '1958'
          }
        ]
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
      {
        id: 11,
        label: 'Tình trạng hiện tại của bạn là gì?',
        input_type: 'item',
        is_required: true,
        name: 'status',
        message: 'tình trạng hiện tại',
        options: [
          {
            id: 701,
            name: 'Sẵn sàng đi làm ngay'
          },
          {
            id: 702,
            name: 'Tôi cần thời gian chuẩn bị'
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
        is_max_length: true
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
