import { Constant } from '@/resources';

/**
 * Các bước ở Thông tin doanh nghiệp
 *
 * Bước 1: Thông tin Doanh nghiệp
 * Bước 2: Xác minh giấy phép kinh doanh
 * Bước 3: Xác minh email
 */
export const StepsType = {
  INFO: 'info',
  VERIFY_FILE: 'upload_file',
  VERIFY_EMAIL: 'email'
};

export const InputSteps = {
  info: {
    id: 1,
    description: 'Nhập thông tin mô tả',
    items: [
      {
        id: 2,
        label: 'Mã số thuế doanh nghiệp',
        input_type: 'custom',
        is_required: true,
        name: 'tax_code',
        max_length: '20',
        is_max_length: true,
        message: 'mã số thuế doanh nghiệp',
        icon_close: true
      },

      {
        id: 3,
        label: 'Tên doanh nghiệp',
        input_type: 'text',
        is_required: true,
        name: 'name',
        max_length: '256',
        is_max_length: true,
        message: 'tên doanh nghiệp',
        capitalize: true,
        icon_close: true
      },

      {
        id: 4,
        label: 'Quy mô',
        input_type: 'option',
        is_required: true,
        name: 'org_size',
        max_length: '150',
        is_max_length: true,
        message: 'quy mô',
        show_required: true,
        multiple: false,
        dataSources: { from: 'job_config', name: 'org_sizes' },
        maxOptions: 1,
        onlyOne: true
      },
      {
        id: 5,
        label: 'Lĩnh vực kinh doanh',
        input_type: 'option',
        is_required: true,
        name: 'industry_ids',
        max_length: '150',
        is_max_length: true,
        message: 'lĩnh vực kinh doanh',
        show_required: true,
        dataSources: { from: 'job_config', name: 'org_industries' },
        multiple: true,
        maxOptions: 3
      },
      {
        id: 6,
        label: 'Địa chỉ công ty/ cửa hàng',
        input_type: 'text',
        is_required: true,
        name: 'address',
        max_length: '256',
        is_max_length: true,
        message: 'địa chỉ công ty/ cửa hàng',
        icon_close: true
      },
      {
        id: 7,
        label: 'Website',
        input_type: 'text',
        is_required: false,
        name: 'site_url',
        max_length: '256',
        is_max_length: true,
        message: '',
        icon_close: true
      },
      {
        id: 9,
        label: 'Giới thiệu về công ty/ cửa hàng của bạn',
        input_type: 'textarea',
        is_required: false,
        name: 'about',
        is_max_length: false,
        message:
          'Thông tin mô tả không được vượt quá 2000 ký tự. Vui lòng thử lại',
        length: 2000,
        hidden_length: true,
        icon_close: true
      },
      {
        id: 10,
        label: 'Logo công ty/ cửa hàng',
        input_type: 'upload',
        is_required: false,
        name: 'logo'
      }
    ]
  },
  upload_file: {
    id: 2,
    description: 'Xác minh Giấy phép kinh doanh',
    items: [
      {
        id: 11,
        label: 'Giấy phép kinh doanh',
        input_type: 'upload_files',
        is_required: true,
        name: 'attachments',
        message: 'Vui lòng tải lên Giấy tờ xác minh doanh nghiệp',
        capitalize: true,
        description:
          'Chấp nhận định dạng pdf, jpeg, png và dung lượng <10mb. Upload tối đa 5 file',
        suggest: {
          caption: 'Mẹo cho bạn: Giấy phép hợp lệ là?',
          suggest_items: [
            'Cần đầy đủ các mặt và con dấu, không chỉnh sửa, che, cắt.',
            'Bản photo cần công chứng và không quá 6 tháng tính tới hiện tại.',
            'Chấp nhận các giấy tờ hợp pháp chứng minh được việc thành lập cơ quan/ tổ chức.'
          ],
          url: 'https://vieclam.net/blog/huong-dan-xac-minh-doanh-nghiep-23594/',
          url_description: 'Xem hướng dẫn chi tiết'
        }
      }
    ]
  },
  email: {
    id: 3,
    description: 'Xác minh email',
    items: [
      {
        id: 12,
        label: 'Nhập email cá nhân/công ty',
        input_type: 'email_org',
        is_required: true,
        name: 'org_email',
        message: 'email cá nhân/công ty',
        suggest: {
          caption: 'Mẹo cho bạn: Nên nhập loại email nào là tốt nhất?',
          suggest_items: [
            `<b>Email công ty là điều kiện </b> để tài khoản doanh nghiệp có thể nâng lên cấp 3. Tặng thêm 30 lượt mở khoá hồ sơ, hiển thị logo tại trang chủ và rất nhiều đặc quyền khác.`
          ]
        }
      }
    ]
  }
};

export const TEST_AUDIT_ERROR = {
  error: {
    org: {
      1800: ['Mã số thuế không khớp']
    },
    attachment: {
      1803: ['Giấy tờ không đúng với doanh nghiệp'],
      1804: ['Chưa cung cấp đầy đủ giấy phép']
    },
    org_email: {
      1807: ['Email k  hợp lệ']
    }
  }
};

const DATA = {
  org_id: 0,
  tax_code: '031   703 5 5  ',
  name: 'CÔNG TY TNHH ahihi',
  address:
    '08 Nguyễn Văn Tráng, Phường Bến Thành, Quận 12, Thành phố Hồ Chí Minh',
  industry_ids: [1700, 1704],
  org_size: 1601,
  org_type: 1,
  logo: 'https://cloud.muaban.net/orgs/2024/10/30/055/f0800ad6cfa740adae32aed6d28efc17.jpeg',
  site_url: '',
  about: '',
  org_email: 'HrMail@abc.net',
  is_completed: true,
  attachments: [
    {
      file: {
        path: 'download.jpg'
      },
      url: '/2024/12/23/233/dbd0962da037494690a40875dbe49131.jpg',
      status: 2,
      title: 'download.jpg',
      id: 2126
    },
    {
      file: {
        path: 'download2.png'
      },
      url: '/2024/12/23/233/d36a5bdfaf514c1499e5e32e199d6234.png',
      status: 2,
      title: 'download.png',
      id: 2127
    }
  ]
};
