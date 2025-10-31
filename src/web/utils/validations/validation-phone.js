export const validationPhone = {
  required: 'Vui lòng nhập số điện thoại.',
  validate: value => /^0\d{9,10}$/.test(value) || 'Số điện thoại phải đủ 10 số.'
};
export const isPhone = phone => /^0\d{9}$/.test(phone);
