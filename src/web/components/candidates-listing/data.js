import { Constant } from '@/resources';

export const candidatesFilter = [
  {
    id: 1,
    label: 'Ngành nghề',
    input_type: 'option_api',
    name: 'job_types',
    dataSources: {
      from: Constant.dataSources.job_config,
      name: 'job_types'
    },
    is_pin: false,
    multiple: true,
    isShowFooter: true,
    typeInput: 'checkbox'
  },
  {
    id: 2,
    label: 'Loại hình công việc',
    input_type: 'option_api',
    name: 'job_contract_type',
    dataSources: {
      from: Constant.dataSources.job_config,
      name: 'job_contract_type'
    },
    is_pin: true,
    isShowFooter: false
  },
  // {
  //   id: 3,
  //   label: 'Thời gian cập nhật hồ sơ',
  //   input_type: 'option_api',
  //   name: 'changed_at',
  //   dataSources: {
  //     from: Constant.dataSources.job_config,
  //     name: 'changed_at'
  //   },
  //   is_pin: true
  // },
  {
    id: 4,
    label: 'Trình độ học vấn',
    input_type: 'option_api',
    name: 'education',
    dataSources: {
      from: Constant.dataSources.job_config,
      name: 'education'
    }
  },
  {
    id: 5,
    label: 'Kinh nghiệm',
    input_type: 'option_api',
    name: 'experience',
    dataSources: {
      from: Constant.dataSources.job_config,
      name: 'experience'
    }
  },
  {
    id: 6,
    label: 'Giới tính',
    input_type: 'option_api',
    name: 'gender',
    dataSources: {
      from: Constant.dataSources.job_config,
      name: 'gender'
    }
  }
  // {
  //   id: 7,
  //   label: 'Trạng thái ứng viên',
  //   input_type: 'option_api',
  //   name: 'is_ready',
  //   dataSources: {
  //     from: Constant.dataSources.job_config,
  //     name: 'is_ready'
  //   }
  // },
  // {
  //   id: 8,
  //   label: 'Trạng thái hồ sơ',
  //   input_type: 'option_api',
  //   name: 'is_satisfied',
  //   dataSources: {
  //     from: Constant.dataSources.job_config,
  //     name: 'is_satisfied'
  //   }
  // }
];

export const sortData = [
  // { id: 800, label: 'Tất cả' },
  { id: 802, label: 'Mới nhất' },
  { id: 801, label: 'Hồ sơ tốt' }
];

export const defaultValueCandidate = {
  changed_at: 0,
  education: 0,
  experience: 0,
  gender: 0,
  is_ready: 0,
  is_satisfied: 0,
  job_contract_type: 0,
  job_types: 0,
  city_id: 0,
  district_id: [],
  offset: 0,
  sort_types: [802],
  limit: 20
};
