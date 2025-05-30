import { friendlyStr, toPascalCaseWithSpaces } from './common';

export const getLocationSeoCandidateDetail = (object = {}, values) => {
  const city = Array.isArray(values) ? object?.[values[0]]?.name : null;
  const district =
    city && values?.length === 2 ? object?.[values[1]]?.name : null;
  return district || city ? `tại ${district ?? ''} ${city ?? ''}` : '';
};

export const getJobValueSEOCandidateDetail = (array = [], values) => {
  let jobType = Array.isArray(values)
    ? array?.find(x => x.id === values[0])?.name
    : null;
  jobType = jobType && values?.length > 1 ? 'Đa ngành nghề' : jobType;
  return jobType ?? '';
};

export const friendlyCandidateUrl = (str = '', id) =>
  '/chi-tiet-ung-vien/' + friendlyStr(str) + '-id' + id;

/**
 * kn -> experience
 * td-> education
 * gt -> gender
 */
const changeKeyParamsValue = {
  experience: 'kn',
  education: 'td',
  gender: 'gt'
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
 * @returns experience -> ?kn=602&td=512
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

/**
 * value: 1 -> [802,801], 2 ->  [801], default: 0 ([802])
 */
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

/**
 *
 * @param {*} data
 * @param {*} jobConfig
 * @param {*} cityConfig
 * @param {*} params với các filter: city_id, districts, job_types
 * @returns
 */
export const modifySeoCandidateListing = (
  data,
  jobConfig = [],
  cityConfig = {},
  params
) => {
  const jobValue = params?.job_types
    ? jobConfig.find(i => i.id === params?.job_types?.[0])?.name
    : '';

  const cityVale = params?.city_id
    ? cityConfig?.[params?.city_id[0]]?.name
    : null;

  const districtVale = params?.districts
    ? cityConfig?.[params?.districts[0]]?.name
    : null;

  const location =
    districtVale || cityVale
      ? `tại ${districtVale ?? ''} ${cityVale ?? ''}`
      : '';

  const titleCustom = `Danh sách ứng viên ${jobValue} ${location} mới nhất`;

  const descriptionCustom = `Tìm hồ sơ ứng viên ${jobValue} ${location} nhanh chóng. Nhà tuyển dụng dễ dàng tìm kiếm danh sách CV mới nhất, đa dạng kinh nghiệm ngay tại Vieclam.net.`;
  return {
    ...data,
    titleCustom,
    descriptionCustom
  };
};

export const seoCandidateDetail = (
  detail,
  jobTypeConfig = [],
  cityConfig = {}
) => {
  const { full_name, job_types, locations, user_id } = detail;

  const jobValues = getJobValueSEOCandidateDetail(jobTypeConfig, job_types);
  const locationName = getLocationSeoCandidateDetail(cityConfig, locations);
  const fullName = toPascalCaseWithSpaces(full_name);
  return {
    title: `${fullName} ứng tuyển ${jobValues} tại ${locationName}`,
    description: `Xem hồ sơ ứng viên ${fullName} ứng tuyển ${jobValues} tại ${locationName}. Nhà tuyển dụng dễ dàng tìm kiếm và liên hệ ngay tại Vieclam.net.`,
    canonical: friendlyCandidateUrl(full_name, user_id)
  };
};
