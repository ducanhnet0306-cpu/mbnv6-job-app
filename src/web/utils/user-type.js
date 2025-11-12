const userTypes = {
  1: 'Cơ bản',
  2: 'Đồng',
  3: 'Bạc',
  4: 'Vàng',
  9: 'Đại lý'
};
export const getUserType = userType => userTypes[userType] ?? null;
