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
          options: getBirthYears(),
          show_required: true
        },
        {
          id: 3,
          label: '',
          input_type: 'radio',
          is_required: true,
          name: 'gender',
          message: 'giới tính',
          dataSources: {
            from: Constant.dataSources.job_config,
            name: 'gender'
          },
          show_required: true
        },
        {
          id: 4,
          label: 'Trình độ học vấn',
          input_type: 'option_api',
          is_required: true,
          name: 'education',
          message: 'trình độ học vấn',
          dataSources: {
            from: Constant.dataSources.job_config,
            name: 'education'
          },
          show_required: true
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
          maxOptions: 5,
          show_required: true
        },
        {
          id: 3,
          label: 'Khu vực muốn làm việc',
          input_type: 'location',
          is_required: true,
          name: 'locations',
          message: 'khu vực muốn làm việc'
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
          message: 'loại hình công việc',
          show_required: true
        },
        {
          id: 4,
          specialLabel: 'Mức lương kỳ vọng là? (VND/ tháng)',
          label: 'Nhập mức lương kỳ vọng',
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
          },
          show_required: true
        },
        {
          id: 6,
          label: 'Trạng thái của bạn?',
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
          ],
          direction: 'vertical'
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
      tip: 'Mô tả kinh nghiệm sẽ giúp nhà tuyển dụng liên hệ với bạn nhanh hơn',
      description_ai:
        '💡 Viết ngắn gọn theo mẫu sau. MBN AI sẽ hoàn thành hồ sơ giúp bạn',
      items: [
        {
          id: 1,
          label: 'Bạn từng làm việc ở đâu chưa?',
          input_type: 'radio',
          is_required: true,
          name: 'has_experience',
          message: 'nơi bạn từng làm việc',
          options: [
            { id: 1, name: 'Đã có kinh nghiệm', value: true },
            { id: 2, name: 'Chưa có kinh nghiệm', value: false }
          ],
          direction: 'vertical'
        },
        // {
        //   id: 8,
        //   label: 'Tổng số năm kinh nghiệm',
        //   input_type: 'experience',
        //   is_required: true,
        //   name: 'experience',
        //   message: 'kinh nghiệm',
        //   dataSources: {
        //     from: Constant.dataSources.job_config,
        //     name: 'experience'
        //   },
        //   depend_on: { field: 'has_experience' }
        // },
        {
          id: 10,
          specialLabel: 'Mô tả ngắn gọn',
          label: 'mô tả ngắn gọn',
          input_type: 'textarea',
          is_required: true,
          name: 'skills',
          max_length: 2000,
          is_max_length: true,
          moreDescs: {
            title: 'Ví dụ:',
            items: [
              'Thời gian làm việc: 2002-2020',
              'Công việc phụ trách: Đảm nhiệm một team bán hàng',
              'Thành tựu đạt được: 3 năm liền là nhân viên xuất sắc',
              'Ưu điểm bản thân: Tốt tính, vui lắm'
            ]
          },
          depend_on: { field: 'has_experience' },
          show_required_special: true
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
              label: 'Tên công ty cũ',
              input_type: 'text',
              is_required: true,
              name: 'company_name',
              max_length: '150',
              is_max_length: true,
              custom_width: '70%'
            },
            {
              id: 24,
              input_type: 'date_range',
              is_required: true,
              name: 'date_range',
              start_date: {
                name: 'start_date',
                label: 'Ngày bắt đầu',
                maxLength: 7,
                is_required: true
              },
              end_date: {
                name: 'end_date',
                label: 'Ngày kết thúc',
                maxLength: 7,
                is_required: true
              }
            },
            // {
            //   id: 22,
            //   label: 'Chức vụ(nếu có)',
            //   input_type: 'option_api',
            //   is_required: false,
            //   name: 'position',
            //   dataSources: {
            //     from: Constant.dataSources.job_config,
            //     name: 'jobseeker_position'
            //   },
            //   message: 'loại hình công việc'
            // },
            {
              id: 23,
              specialLabel: 'Mô tả kinh nghệm làm việc',
              message: 'mô tả kinh nghệm làm việc',
              input_type: 'textarea',
              is_required: true,
              name: 'description',
              max_length: 2000,
              is_max_length: true,
              show_required_special: true,
              moreDescs: {
                title: 'Ví dụ:',
                items: [
                  'Công việc phụ trách: Đảm nhiệm một team bán hàng',
                  'Thành tựu đạt được: 3 năm liền là nhân viên xuất sắc',
                  'Ưu điểm bản thân: Tốt tính, vui lắm'
                ]
              }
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
