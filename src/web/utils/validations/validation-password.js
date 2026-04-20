export const validationPassword = {
  required: 'Vui lòng nhập mật khẩu.',
  validate: value =>
    !value ||
    (value.length >= 6 && value.length <= 50) ||
    'Mật khẩu phải từ 6 - 50 ký tự.'
};
