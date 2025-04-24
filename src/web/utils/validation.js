import { Constant } from '@/resources';
import { convertNumberToLetter, numberWithDots } from './common';

export const validationsPostings = (item, value) => {
  let validation = {};
  if (item.is_pattern && value != '') {
    validation.pattern = {
      value:
        /^(?:https?:\/\/)?(?:www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})?$/,
      message: `Vui lòng nhập đúng đường dẫn`
    };
  }
  if (item.input_type == Constant.posting.number && value != '') {
    validation.min = {
      value: 1,
      message: `${item.label} phải lớn hơn 0 `
    };
  }
  if (item.is_required) {
    if (item.input_type === Constant.input_type.option_api) {
      if (item.multiple) {
        validation.validate = v =>
          v.length > 0 || `Vui lòng chọn ${item.message || item.label}`;
      } else {
        validation.validate = v =>
          v > 0 || `Vui lòng chọn ${item.message || item.label}`;
      }
    } else if (item.input_type === Constant.input_type.email) {
      validation.required = `Nhập email ${item?.message}`;
    } else {
      validation.required = `Vui lòng ${
        item.input_type == Constant.posting.list ||
        Constant.input_type.option === item.input_type
          ? 'chọn'
          : item.input_type == Constant.posting.phone
          ? 'nhập'
          : 'thêm'
      } ${item?.message || item?.label}`;
    }
  }
  if (item.is_min_length) {
    validation.minLength = {
      value: item.min_length,
      message: `${item.label} phải nhiều hơn ${item.min_length} ký tự.`
    };
  }
  if (item.is_max_length) {
    validation.maxLength = {
      value: item.max_length,
      message: `${item.label} phải ít hơn ${item.max_length} ký tự.`
    };
  }

  if (item.is_min_value) {
    let convertedValue = item.min_value;
    if (item.input_type == Constant.posting.currency) {
      convertedValue = convertNumberToLetter(item.min_value);
    } else if (item.input_type == Constant.posting.number) {
      convertedValue = numberWithDots(item.min_value);
    }

    validation.min = {
      value: item.min_value,
      message: `${item.label} phải lớn hơn hoặc bằng ${convertedValue} `
    };
  }

  if (item.is_max_value) {
    validation.max = {
      value: item.max_value,
      message:
        item.input_type == Constant.posting.currency
          ? `${item.label} phải ít hơn ${convertNumberToLetter(
              item.max_value
            )} `
          : `${item.label} phải ít hơn ${item.max_value} `
    };
  }
  return validation;
};

export const commonValidations = item => {
  let validation = {};

  if (item.is_required) {
    validation.required = `Vui lòng ${
      item.input_type == Constant.posting.list
        ? 'chọn'
        : item.input_type == Constant.posting.phone ||
          item.input_type == Constant.input_type.text ||
          Constant.input_type.text_validate === item.input_type ||
          item.input_type == Constant.input_type.email_org
        ? 'nhập'
        : 'thêm'
    } ${item.message || item.label}`;
  }

  if (item.is_min_length) {
    validation.minLength = {
      value: item.min_length,
      message: `${item.label} phải nhiều hơn ${item.min_length} ký tự.`
    };
  }

  if (item.is_max_length) {
    validation.maxLength = {
      value: item.max_length,
      message: `${item.label} phải ít hơn ${item.max_length} ký tự.`
    };
  }

  if (item.is_min_value) {
    validation.min = {
      value: item.min_value,
      message:
        item.input_type == Constant.posting.currency
          ? `${item.label} phải lớn hơn ${convertNumberToLetter(
              item.min_value
            )} `
          : `${item.label.toLowerCase()} phải lớn hơn ${item.min_value} `
    };
  }

  if (item.is_max_value) {
    validation.max = {
      value: item.max_value,
      message:
        item.input_type == Constant.posting.currency
          ? `${item.label} phải ít hơn ${convertNumberToLetter(
              item.max_value
            )} `
          : `${item.label} phải ít hơn ${item.max_value} `
    };
  }
  return validation;
};

export const validationsPhone = () => ({
  required: 'Vui lòng nhập số điện thoại liên hệ',
  validate: value =>
    /^0\d{9}$/.test(value) || 'Số điện thoại phải đủ 10 số và bắt đầu bằng số 0'
});

export const validationsEmail = (
  message = 'Nhập email để nhận thông báo từ nhà tuyển dụng.'
) => ({
  required: message,
  validate: value =>
    value.length == 0 ||
    /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(value) ||
    'Địa chỉ email không hợp lệ'
});

export const validationsPassword = () => ({
  required: 'Vui lòng nhập mật khẩu',
  validate: value => value.length >= 6 || 'Mật khẩu phải chứa ít nhất 6 ký tự'
});

export const validationsFullName = () => ({
  required: 'Vui lòng nhập họ tên',
  maxLength: { value: 150, message: 'Tối đa 150 ký tự' },
  validate: value =>
    /^[a-zA-Z\s\u00C0-\u1EF9]+$/.test(value) ||
    'Không được nhập số hoặc ký tự đặc biệt vào họ tên'
});

export const validationsPostingsBlock = (item, value) => {
  if (item.is_min_length && value.length < item.min_length) {
    return false;
  }

  if (item.is_max_length && value.length > item.max_length) {
    return false;
  }

  if (item.is_max_value && value > item.max_value) {
    return false;
  }

  if (item.is_min_value && value < item.min_value) {
    return false;
  }
  return true;
};

export const validationsBusiness = {
  required: 'Vui lòng nhập tên doanh nghiệp',
  maxLength: {
    value: 100,
    message: 'Tên doanh nghiệp phải ít hơn 100 ký tự.'
  }
};
