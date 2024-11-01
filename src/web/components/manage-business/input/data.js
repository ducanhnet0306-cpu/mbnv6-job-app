import { Constant } from '@/resources';

export const listInputBusiness = org_type => [
  {
    id: 1,
    label: 'Bạn là',
    input_type: 'radio',
    is_required: true,
    name: 'org_type',
    max_length: '150',
    is_max_length: true,
    message: '',
    options: Constant.organization_types
  },

  {
    id: 2,
    label:
      org_type === Constant.organization_types[0].id
        ? `Mã số thuế doanh nghiệp`
        : `Mã số thuế của cá nhân sở hữu`,
    input_type: 'custom',
    is_required: true,
    name: 'tax_code',
    max_length: '20',
    is_max_length: true,
    message:
      org_type === Constant.organization_types[0].id
        ? `mã số thuế doanh nghiệp`
        : `mã số thuế của cá nhân sở hữu`
  },

  {
    id: 3,
    label:
      org_type === Constant.organization_types[0].id
        ? `Tên doanh nghiệp`
        : `Tên hộ kinh doanh`,
    input_type: 'text',
    is_required: true,
    name: 'name',
    max_length: '256',
    is_max_length: true,
    message:
      org_type === Constant.organization_types[0].id
        ? `tên doanh nghiệp`
        : `tên hộ kinh doanh`,
    capitalize: true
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
    label: 'Địa chỉ',
    input_type: 'text',
    is_required: true,
    name: 'address',
    max_length: '256',
    is_max_length: true,
    message: 'địa chỉ'
  },
  {
    id: 7,
    label: 'Website',
    input_type: 'text',
    is_required: false,
    name: 'site_url',
    max_length: '256',
    is_max_length: true,
    message: ''
  },
  {
    id: 9,
    label:
      org_type === Constant.organization_types[0].id
        ? `Mô tả thêm về doanh nghiệp của bạn`
        : `Mô tả thêm về hộ kinh doanh của bạn`,
    input_type: 'textarea',
    is_required: false,
    name: 'about',
    max_length: '2000',
    is_max_length: true,
    message: ''
  },
  {
    id: 10,
    label: 'Logo',
    input_type: 'upload',
    is_required: false,
    name: 'logo'
  }
];
