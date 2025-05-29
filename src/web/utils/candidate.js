import { friendlyStr, getValuesWithObjectName } from './common';

export const getLocationSeoCandidateDetail = (object = {}, values) => {
  if (Object.keys(object).length <= 0) return null;
  //  nếu chọn nhiều quận huyện thì set mỗi "tỉnh thành": tỉnh thành > quận/huyện
  if (values.length > 2) {
    values.length = 2;
  }

  let arrayTemp = [];
  values.map(v => {
    const value = object?.[v]?.name;
    if (value) {
      arrayTemp.unshift(value);
    }
  });

  return arrayTemp.join(' ');
};

export const getJobValueSEOCandidateDetail = (object, name, values) => {
  const jobValues = getValuesWithObjectName(object, name, values);
  if (jobValues.length === 0) {
    return '';
  }
  if (jobValues.length === 1) {
    const firstJobValue = Array.isArray(jobValues[0])
      ? jobValues[0].join(' ')
      : jobValues[0];
    return firstJobValue;
  }
  //  values > 2: mặc định là "Đa ngành nghề"
  return 'Đa ngành nghề';
};

export const friendlyCandidateUrl = (str = '', id) =>
  '/chi-tiet-ung-vien/' + friendlyStr(str) + '-id' + id;

/**
 * kn -> experience
 * tđ-> education
 * gt -> gender
 */
const changeKeyParamsValue = {
  experience: 'kn',
  education: 'tđ',
  gender: 'gt'
};

export const newObjectPushParams = object => {
  const updatedObject = Object.entries(object).reduce((acc, [key, value]) => {
    const newKey = changeKeyParamsValue[key] || key;
    acc[newKey] = value;
    return acc;
  }, {});

  return updatedObject;
};

/**
 * experience -> kn form changeKeyParamsValue
 */
const reverseKeyParamsValue = Object.fromEntries(
  Object.entries(changeKeyParamsValue).map(([key, value]) => [value, key])
);

/**
 *
 * @param {*} object
 * @returns ex: kn -> experience
 */
export const newObjectsFormQueryToParams = object => {
  const updatedObject = Object.entries(object).reduce((acc, [key, value]) => {
    const newKey = reverseKeyParamsValue[key] || key;
    acc[newKey] = value;
    return acc;
  }, {});
  return updatedObject;
};

/**
 *
 * @param {*} ?experience=602&education=512
 * @returns experience -> ?kn=602&tđ=512
 */
export const updateQueryStringCandidate = queryString => {
  const queryParams = queryString.slice(1).split('&');

  const updatedQueryParams = queryParams.map(param => {
    const [key, value] = param.split('=');
    const newKey = changeKeyParamsValue[key] || key;
    return `${newKey}=${value}`;
  });

  const updatedQueryString = `?${updatedQueryParams.join('&')}`;

  return updatedQueryString;
};

export const sortData = [
  // { id: 800, label: 'Tất cả' },
  { id: 802, label: 'Mới nhất', value: 0 },
  { id: 801, label: 'Hồ sơ tốt', value: 2 }
];

/**
 *
 * @param {*} sort
 * @returns
 * sort = 1 -> [802,801], sort = 2 ->  [801]
 */
export const getSortValues = sort => {
  sort = +sort;
  return sort ? (sort === 1 ? [802, 801] : [801]) : [802];
};
