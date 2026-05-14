/* eslint-disable react-hooks/rules-of-hooks */
import { format } from 'date-fns';
import queryString from 'query-string';
import { toast } from 'react-toastify';
import { Constant, Resources } from '@/resources';

export const isBrowser = typeof window !== 'undefined';

export const numberOnly = value => value.replace(/[^0-9]/g, '');

let scrollbarWidth = 0;
let scrollPosition = 0;
let isLocked = false;

export const bodyOverflow = active => {
  if (typeof window === 'undefined') return;

  const w = window;
  const d = document;
  const de = d.documentElement;
  const db = d.body;

  if (active && !isLocked) {
    isLocked = true;

    // Save current scroll position
    scrollPosition =
      w.pageYOffset || w.scrollY || de.scrollTop || db.scrollTop || 0;

    // Calculate scrollbar width
    if (scrollbarWidth === 0) {
      scrollbarWidth = w.innerWidth - de.clientWidth;
    }

    // Lock body
    db.style.position = 'fixed';
    db.style.top = `-${scrollPosition}px`;
    db.style.left = '0';
    db.style.right = '0';
    db.style.width = '100%';
    db.style.overflow = 'hidden';

    // Handle scrollbar width compensation
    if (window.innerWidth > 1024 && db.scrollHeight > de.clientHeight) {
      const scrollbarWidthAsString = `${scrollbarWidth}px`;
      db.style.setProperty(
        'padding-right',
        scrollbarWidthAsString,
        'important'
      );
      de.style.setProperty('--missing-scrollbar-width', scrollbarWidthAsString);
    }
  } else if (!active && isLocked) {
    isLocked = false;

    const savedScrollPosition = scrollPosition;

    // Reset styles
    scrollbarWidth = 0;
    de.style.setProperty('--missing-scrollbar-width', '0px');
    db.removeAttribute('style');
    scrollPosition = 0;

    // Restore scroll position
    if (savedScrollPosition > 0) {
      w.scrollTo(0, savedScrollPosition);

      requestAnimationFrame(() => {
        w.scrollTo(0, savedScrollPosition);
        de.scrollTop = savedScrollPosition;
        db.scrollTop = savedScrollPosition;
      });
    }
  }
};

export const convertObjectToObjectByID = records => {
  if (records) {
    const keysRecord = Object.keys(records);
    if (keysRecord.length) {
      let temp = { ...records };
      for (var key in records) {
        if ('id' in records[key]) {
          temp[key] = records[key].id;
        } else if ('max' in records[key]) {
          temp[key] = { max: records[key].max, min: records[key].min };
        } else if ('ids' in records[key]) {
          temp[key] = [...records[key].ids.split(',').map(Number)];
        } else if (key == 'q') {
          temp[key] = records[key].value;
        }
      }
      return temp;
    }
  }
  return {};
};

export const getHash = hashStr => {
  let hash = {};
  const hashIndex = hashStr.indexOf('#');
  if (hashIndex >= 0) {
    let hashClean = hashStr.substring(hashStr.indexOf('#')).replace('#', '');
    if (hashClean) {
      let items = hashClean.split('&');
      items.forEach(item => {
        const splits = item.split('=');
        hash[splits[0]] = splits[1];
      });
    }
  }
  return hash;
};

/** `{ cat: { id: 2, name: "abc" } } -> { cat: 2 }`. */
export const convertFilterValues = p => {
  const resp = {};
  Object.keys(p).forEach(key => (resp[key] = p[key].id));
  return resp;
};

/** Format số. VD `1234` -> `1.234` */
export const numberWithDots = x => {
  if (x === null || x === undefined) {
    return '';
  }
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

export const toVND = number => `${numberWithDots(number)}đ`;

export const getListingCover = (item, categoryConfig = {}) => {
  let imgSrc;
  let position = null;
  let hasImg = false;
  if (item.company_image) {
    imgSrc = item.company_image;
    hasImg = true;
  } else {
    const catId =
      item.job_types?.length > 0 ? item.job_types[0] : item.subcategory_id;
    position = categoryConfig[catId]?.pos;
  }

  return { imgSrc, position, hasImg };
};

export const getSpecialListingDefaultCover = (item, categoryConfig = {}) => {
  let position = null;

  const catId =
    item.job_types?.length > 0 ? item.job_types[0] : item.subcategory_id;
  position = categoryConfig[catId]?.pos;

  // Do dùng chung 1 hình với MBN, mà size MBN > size VLN nên phải tính toán lại position phía client.
  // Dùng hình của mobile để k bị quá kích thước, position lệch 8px.
  if (position) {
    position = { x: +position.x + 8, y: +position.y + 8 };
  }
  return position;
};

/** Chỉ lấy những key liên quan job. */
export const getClassifiedProperties = (src, remove) => {
  let temp = {};
  const listField = [
    'city_id',
    'category_id',
    'subcategory_id',
    'district_id',
    'job_types',
    'price',
    'offset'
  ];
  listField.forEach(field => {
    if (!remove.includes(field) && src[field]) {
      temp[field] = src[field];
    }
  });

  return temp;
};

export const copyToClipboard = value => {
  const textArea = document.createElement('textarea');
  textArea.value = value;
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand('Copy');
  textArea.remove();
};

export const toVnDate = (dateString, noDay) => {
  if (!dateString) return '';
  const dateConvert = new Date(dateString);
  const yyyy = dateConvert.getFullYear();
  let mm = dateConvert.getMonth() + 1; // Months start at 0!
  let dd = dateConvert.getDate();

  if (dd < 10) dd = '0' + dd;
  if (mm < 10) mm = '0' + mm;
  if (noDay) {
    return mm + '/' + yyyy;
  }
  return dd + '/' + mm + '/' + yyyy;
};

// Remove Accents VietNamese
// Ex : Nguyễn Văn Cỏ => Nguyen Van Co
export const removeAccents = str => {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('Đ', 'D')
    .replaceAll('đ', 'd')
    .toLowerCase();
};

/** `{ salary: { min: 1, max: 5 }, cat: 3 } --> { salary: '1-5', cat: 3 }`. */
export const convertObjectToParam = (records = {}) => {
  const keys = Object.keys(records);
  const result = {};
  if (keys.length) {
    keys.forEach(key =>
      records[key] && typeof records[key] == 'object' && records[key].max
        ? (result[key] = `${records[key].min}-${records[key].max}`)
        : (result[key] = `${encodeURIComponent(records[key])}`)
    );
  }
  return result;
};

export const toastUnimplementFeature = () =>
  toast.info('Tính năng đang được phát triển');

export const convertNumberToLetter = v => {
  var arr = ['tỷ', 'triệu', 'ngàn', 'đồng'];
  if (v <= 1000) return v + ' đồng';

  var res = '';
  var d = 0;
  v = v / 1000;
  // nghìn
  d = v % 1000;

  if (d > 0) {
    res = parseInt(d) + ' ' + arr[2];
    v = v - d;
  }
  // triệu
  v = v / 1000;
  d = v % 1000;
  if (d > 0) {
    res = d + ' ' + arr[1] + (res == '' ? '' : ' ') + res;
    v = v - d;
  }
  // tỷ
  d = v / 1000;
  if (d > 0) {
    res = d + ' ' + arr[0] + (res == '' ? '' : ' ') + res;
  }
  return res;
};

export const getCandidateStatus = (is_ready, showAll = false) => {
  if (is_ready === true)
    return {
      id: 1,
      name: 'Đi làm ngay',
      color: '#187741',
      icon: '/icons/candidate-status-already.svg'
    };

  // TODO: Xóa showAll sau khi cho hiển thị status khác is_ready.
  if (showAll) {
    if (is_ready === false)
      return {
        id: 2,
        name: 'Cần thêm thời gian chuẩn bị',
        color: '#E59900',
        icon: '/icons/candidate-status-not-ready.svg'
      };
  }
  return {};
};

export function dataURItoBlob(dataURI) {
  let byteString;
  if (dataURI.split(',')[0].indexOf('base64') >= 0) {
    byteString = atob(dataURI.split(',')[1]);
  } else {
    byteString = unescape(dataURI.split(',')[1]);
  }
  let mimeString = dataURI.split(',')[0].split(':')[1].split(';')[0];
  let ia = new Uint8Array(byteString.length);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  return new Blob([ia], { type: mimeString });
}

const minAge = 18;
const maxAge = 60;
export const getBirthYears = () => {
  const ages = [];
  const currentYear = new Date().getFullYear();
  for (let i = minAge; i <= maxAge; i++) {
    const age = currentYear - i;
    ages.push({ id: age, name: age.toString() });
  }
  return ages;
};

export const salaryFormat = (min = 0, max = 0, prefix = ' tháng') => {
  if (min <= 0 && max <= 0) {
    return '';
  }

  if (min > 0 && max > 0) {
    return readSalary(min) + ' - ' + readSalary(max) + prefix;
  } else if (min > 0) {
    return 'Từ ' + readSalary(min) + prefix;
  } else if (max > 0) {
    return 'Đến ' + readSalary(max) + prefix;
  }

  return '';
};

export const readSalary = money => {
  const oneThousand = 1000;
  const oneMilion = 1000000;
  const oneBilion = 1000000000;

  if (money < oneThousand) {
    return money.toString();
  }

  if (money < oneMilion) {
    // Case 999.999 làm tròn lên 1tr.
    const thousands = money / oneThousand;
    return thousands >= oneThousand
      ? removeTrailDecimalZero(`${(money / oneMilion).toFixed(1)} triệu`)
      : `${thousands.toFixed(0)} nghìn`;
  }

  if (money < oneBilion) {
    // Case 999.999.999 làm tròn lên 1 tỷ.
    const milions = money / oneMilion;
    return milions >= oneThousand
      ? removeTrailDecimalZero(`${(money / oneBilion).toFixed(1)} tỷ`)
      : removeTrailDecimalZero(`${(money / oneMilion).toFixed(1)} triệu`);
  }

  return removeTrailDecimalZero(`${(money / oneBilion).toFixed(1)} tỷ`);
};

const removeTrailDecimalZero = input => input.replace('.0', '');

export const toCommas = value => {
  if (isNaN(value)) return value;

  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

/** Format số mục chưa hoàn thành để trở thành hồ sơ tốt. */
export const getMissingFields = count => {
  let missingFieldCount = '';
  if (count) {
    missingFieldCount = count.toString();
  }

  return missingFieldCount;
};

//** Get location từ locations[] */
export const getCandidatesLocation = (locations, citiesConfig) => {
  if (Object.keys(citiesConfig).length === 0) {
    return '';
  }

  let label = '';
  if (locations?.length > 0) {
    //** Hiện tại data chưa đúng. Data đúng thì location[0] luôn có parent == 0 */
    const city = citiesConfig[locations[0]];
    if (city?.parent == 0) {
      label = city.name;
    } else {
      const parent = citiesConfig[city.parent];
      label = parent.name;
    }
  }

  return label;
};

//** Get locations của detail (chỉ lấy Quận/huyện) */
export const getCandidateLocationDetail = (locations = [], citiesConfig) => {
  let newArray = [...locations];
  let values = [];
  if (locations?.length > 1) {
    const city = citiesConfig[locations[0]];
    if (city?.parent == 0) {
      newArray.shift();
    }

    const newValues = newArray.map(v => citiesConfig[v]?.name);
    values = newValues;
  } else {
    const newValues = newArray.map(v => citiesConfig[v]?.name);
    values = newValues;
  }

  return values;
};

//** Format date with date-fns */
export const formatDate = (date, typeFormat) => {
  return format(new Date(date), typeFormat);
};

export function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min) + min);
}

const backgrounds = [
  '#E97293',
  '#ED6F67',
  '#F49755',
  '#F7B64B',
  '#56B786',
  '#2ECBBE',
  '#62B7ED',
  '#8384E3'
];
const bgrMapping = {};
export const getCoverBackgroundColor = id => {
  if (!id) {
    return backgrounds[0];
  }

  if (bgrMapping[id]) {
    return bgrMapping[id];
  }

  const random = id % backgrounds.length;
  bgrMapping[id] = backgrounds[random];
  return bgrMapping[id];
};

/** Map url MBN và VLN theo code-url. */
export const MBN_VLN_MAPPINGS = {
  deposit: Resources.mbnPages.deposit,
  coupon: Resources.mbnPages.coupon,
  invoice: Resources.mbnPages.invoices,
  transaction: Resources.mbnPages.transactions,
  profile: Resources.mbnPages.profile,
  manage_wallet: Resources.mbnPages.mbpay
};

export const copyJSON = source => JSON.parse(JSON.stringify(source));

const urgentMbn = [Constant.mbnServiceIds.VIPS, Constant.mbnServiceIds.SPTOP];
const urgentVln = [Constant.serviceIds.urgent];
export const isPostingUrgent = classified => {
  // Case có `service_ids`.
  if (classified.service_ids?.length > 0) {
    return classified.service_ids.some(id => urgentVln.includes(id));
  }
  return false;
};

export const VLNServices = [
  // Dịch vụ hiển thị
  { id: 9032, name: 'Nổi bật', service_id: 9032 },
  { id: 9016, name: 'Cao cấp', service_id: 9016 },
  { id: 9008, name: 'Chuyên nghiệp', service_id: 9008 },
  { id: 9004, name: 'Tiêu chuẩn', service_id: 9004 },
  { id: 9002, name: 'Tiết kiệm', service_id: 9002 },
  { id: 9001, name: 'Hiển thị', service_id: 9001 },
  // Dịch vụ add-on
  {
    id: 10016,
    name: 'Ghim trang đầu',
    service_id: 10016,
    service_add_on: 10016
  },
  {
    id: 10008,
    name: 'Hiển thị "đãi ngộ" hấp dẫn',
    service_id: 10008,
    service_add_on: 10008
  },
  {
    id: 10004,
    name: 'Tiêu đề nổi bật',
    service_id: 10004,
    service_add_on: 10004
  },
  { id: 10002, name: 'Nhãn HOT', service_id: 10002, service_add_on: 10002 },
  { id: 10001, name: 'Nhãn Gấp', service_id: 10001, service_add_on: 10001 }
];

export const getServiceName = id => {
  switch (id) {
    case 9032:
      return 'Nổi bật';
    case 9016:
      return 'Cao cấp';
    case 9008:
      return 'Chuyên nghiệp';
    case 9004:
      return 'Tiêu chuẩn';
    case 9002:
      return 'Tiết kiệm';
    case 9001:
      return 'Hiển thị';
    case 10016:
      return 'Ghim trang đầu';
    case 10008:
      return 'Hiển thị "đãi ngộ" hấp dẫn';
    case 10004:
      return 'Tiêu đề nổi bật';
    case 10002:
      return 'Nhãn HOT';
    case 10001:
      return 'Nhãn Gấp';
    default:
      return '';
  }
};

export const RankInfo = {
  1: {
    title: 'Thường',
    style: {
      backgroundColor: '#343434',
      color: '#FFFFFF',
      backgroundLine: '#2F2F2D'
    },
    imgSrc: Resources.images.loyalRankTextNormal
  },
  2: {
    title: 'Đồng',
    style: {
      backgroundColor: 'linear-gradient(90deg, #7F6742 51.6%, #614819 100%)',
      color: '#FFFFFF',
      backgroundLine: '#4E3B11'
    },
    imgSrc: Resources.images.loyalRankTextBronze
  },
  3: {
    title: 'Bạc',
    style: {
      backgroundColor: 'linear-gradient(90deg, #DBE0DE 57.13%, #B4B7B6 100%)',
      color: '#1B2836',
      backgroundLine: '#A1A4A3'
    },
    imgSrc: Resources.images.loyalRankTextSilver
  },
  4: {
    title: 'Vàng',
    style: {
      backgroundColor: 'linear-gradient(90deg, #F4DE74 54.23%, #ECC646 100%)',
      color: '#1B2836',
      backgroundLine: '#E9CB4E'
    },
    imgSrc: Resources.images.loyalRankTextGold
  },
  5: {
    title: 'Bạch Kim',
    style: {
      backgroundColor: 'linear-gradient(90deg, #59A0B1 39.87%, #3C6B7A 100%)',
      color: '#FFFFFF',
      backgroundLine: '#48707A'
    },
    imgSrc: Resources.images.loyalRankTextPlatinum
  },
  6: {
    title: 'Kim Cương',
    style: {
      backgroundColor: 'linear-gradient(90deg, #E39AED 39.87%, #9F73E5 100%)',
      color: '#FFFFFF',
      backgroundLine: '#6E5995'
    },
    imgSrc: Resources.images.loyalRankTextDiamond
  }
};

/**
 *
 * @returns true - detail.service_end < now
 */
export const dateServiceEndExpired = service_end => {
  const now = new Date();
  const dateServiceEnd = new Date(service_end);
  return dateServiceEnd < now;
};

export const groupBy = (items, key) => {
  const result = {};
  items?.forEach(item => {
    const selector = item[key];
    if (selector in result) {
      result[selector].push(item);
    } else {
      result[selector] = [item];
    }
  });
  return result;
};

/**
 *
 * @param {*} service_end
 * @param {*} subcategory_id
 * @returns true - show tooltip
 */
export const isShowTooltipApply = (serviceEnd, subcategoryId) =>
  !dateServiceEndExpired(serviceEnd) && subcategoryId === Constant.catId;

export const CalculateAge = birthYear => {
  const now = new Date();
  const currentYear = now.getFullYear();
  return currentYear - birthYear;
};

/**
 *
 * @param {*} errorsObject
 * @param {*} itemValues array group item?.name (field_item.index.field_name)
 * @returns
 */
export const getErrorsInputGroup = (errorsObject, itemValues) => {
  const itemError = itemValues.reduce(
    (object, valueCurrent) =>
      object && object[valueCurrent] !== 'undefined'
        ? object[valueCurrent]
        : undefined,
    errorsObject
  );
  return itemError;
};

export const isSandbox = process.env.NEXT_PUBLIC_IS_SANDBOX === 'true';
export const compareArr = (arrA, arrB) => {
  if (arrA.length !== arrB.length) return false;
  else {
    // Comparing each element of your array
    for (var i = 0; i < arrA.length; i++) {
      if (arrA[i] !== arrB[i]) {
        return false;
      }
    }
    return true;
  }
};

export const getCandidateCoverLetter = (full_name = '') => {
  if (full_name) {
    const name = full_name.trim().split(' ');
    const firstLetter = name[name.length - 1].charAt(0);
    return removeAccents(firstLetter).toUpperCase();
  }

  return '';
};

/** service_ids: muaban từ classified.service_id, vieclam từ classified.service_ids.
 * @returns Mảng service_ids.
 */
export const getClassifiedServiceIds = classified => {
  let serviceIds = [];

  if (classified.source_id === Constant.sourceId.mbn) {
    // Case muabannet mua SPTOP tặng VIPS, tương ứng TopAds tặng Tuyển gấp.
    if (classified.service_id === Constant.mbnServiceIds.SPTOP) {
      serviceIds.push(Constant.mbnServiceIds.VIPS);
    }
    serviceIds.push(classified.service_id);
  } else if (classified.source_id === Constant.sourceId.vln) {
    serviceIds = classified.service_ids;
  }

  return serviceIds;
};

export const getServiceUnitDisplay = service_id =>
  service_id !== Constant.serviceIds.buyCandidate ? 'ngày' : 'lượt';

export const getDisplayServiceType = service =>
  service?.is_free ? 'free' : 'display';

const easeInOutQuad = t => {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
};

/** Scroll top smooth, k dùng built-in vì có thể tắt ở cài đặt của trình duyệt. */
export const scrollToTopSmoothly = (duration = 450) => {
  const start = window.pageYOffset;
  const startTime =
    'now' in window.performance ? performance.now() : new Date().getTime();

  const scroll = () => {
    const now =
      'now' in window.performance ? performance.now() : new Date().getTime();
    const time = Math.min(1, (now - startTime) / duration);
    const timeFunction = easeInOutQuad(time);

    window.scrollTo(0, Math.ceil((1 - timeFunction) * start));

    if (time < 1) {
      requestAnimationFrame(scroll);
    }
  };

  requestAnimationFrame(scroll);
};

// Hàm viết hoa chữ đầu
export const capitalizeWords = name => {
  if (!name) return '';

  // Chuyển thành chữ thường và tách các từ
  return (
    name
      .toLowerCase()
      .split(' ')
      // Lọc bỏ khoảng trắng thừa
      .filter(word => word.length > 0)
      // Viết hoa chữ cái đầu của mỗi từ
      .map(word => {
        // Viết hoa chữ cái đầu của mỗi từ
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      // Nối lại thành chuỗi
      .join(' ')
  );
};

// Client tự động thêm "/" ở cuối nên xảy ra lỗi mismatch hydrated.
export const normalizeUrl = url => (url?.endsWith('/') ? url : `${url}/`);

export const getSeoParamForCandidate = p => {
  let object = {};
  const arrsParam = ['city_id', 'districts', 'job_types'];
  const fieldNameMap = {
    city_id: 'city_id',
    districts: 'district_id',
    job_types: 'job_type'
  };

  arrsParam.forEach(array => {
    const value = p[array];
    const isArrayWithValues = Array.isArray(value) && value.length > 0;
    const fieldValue = isArrayWithValues ? value[0] : +value;

    if (!isNaN(fieldValue)) {
      object[fieldNameMap[array]] = fieldValue;
    }
  });

  return queryString.stringify(object);
};

/**
 *
 * @param {*} object
 * @param {*} fieldsKeep field không cần convert sang string - mặc định: sort
 * @returns newObject: converted to string
 */
export const convertArrayToStringFromObject = (
  object = {},
  fieldsKeep = ['sort']
) => {
  if (Object.keys(object) <= 0) {
    return null;
  }
  return Object.entries(object).reduce((result, [key, value]) => {
    if (fieldsKeep.includes(key) || !Array.isArray(value)) {
      result[key] = value;
    } else {
      result[key] = value.length ? value.toString() : '';
    }
    return result;
  }, {});
};

/**
 *
 * @param {*} object object had value is array
 * @param {*} fieldsKeep
 * @returns
 */
export const convertArrayOneElementToNumber = (
  object = {},
  fieldsKeep = ['job_types', 'districts']
) => {
  if (Object.keys(object) <= 0) {
    return null;
  }
  return Object.entries(object).reduce((result, [key, value]) => {
    result[key] =
      !fieldsKeep.includes(key) && Array.isArray(value) && value.length === 1
        ? value[0]
        : value;

    return result;
  }, {});
};

export const getIdFromUrl = url => {
  var m = url.match(/\d+$/g);
  return m ? parseInt(m[0], 10) : 0;
};

export const friendlyStr = name => {
  let slug = name.toLowerCase();
  slug = slug.replace(/\([^)]*\)/g, '');
  slug = slug.replace(/đ/g, 'd');
  slug = slug.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  slug = slug.replace(/[^a-z0-9\s-]/g, '');
  slug = slug.trim().replace(/\s+/g, '-');
  slug = slug.replace(/-+/g, '-');
  return slug;
};

export const toPascalCaseWithSpaces = str => {
  return str
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const isMoreThan24Hours = datetimeString => {
  try {
    const givenDate = new Date(datetimeString);

    const now = new Date();

    const timeDifference = now.getTime() - givenDate.getTime();

    const twentyFourHoursInMs = 24 * 60 * 60 * 1000;

    return timeDifference > twentyFourHoursInMs;
  } catch (error) {
    return false;
  }
};

export const isServiceExpired = datetimeString => {
  try {
    const serviceEnd = new Date(datetimeString);

    const now = new Date();

    return serviceEnd.getTime() < now.getTime();
  } catch (error) {
    return false;
  }
};

/**
 * @param {*} created
 * @returns true chưa phát sinh giao dịch nạp tiền
 */
export const isAccountHasDeposit = (loginInfo = {}) => {
  if (!Object.hasOwn(loginInfo, 'is_deposit') || loginInfo?.is_deposit) {
    return false;
  }
  return true;
};
