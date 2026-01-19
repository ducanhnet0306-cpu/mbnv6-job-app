import Popup, { PopupType } from '../popup';
import { useAppContext } from '@/context';
import EmailContent from './email-content';
import { userServices } from '@/services';
import NoLogin from './no-login';
import { useEffect, useState } from 'react';
import { Constant } from '@/resources';
import { userAction } from '@/context/actions/user-action';
import { toast } from 'react-toastify';

const NOT_EXPERIENCE_ID = 607;

const EmailPopup = ({
  open,
  onClose,
  setIsActiveToggle,
  detail,
  self,
  setOpenLogin,
  setStep,
  setReturnUrl,
  setIsTracking,
  titleBody,
  filters = null
}) => {
  const {
    state: {
      common: { isMobile },
      user: { authorized }
    },
    dispatch
  } = useAppContext();

  const [suggest, setSuggest] = useState(null);

  // Xử lý get ra các tiêu chí khi có filters
  useEffect(() => {
    if (!filters) return;
    const suggestions = buildSuggestionsFromFilters(filters);
    setSuggest(suggestions);
  }, [filters]);

  const buildLocationString = filters => {
    const locations = [
      filters?.district_id?.value?.toLowerCase(),
      filters?.city_id?.value
    ].filter(Boolean);

    return locations.length > 0 ? locations.join(', ') : '';
  };

  const buildJobTypeString = filters => {
    const parts = [filters?.category_id?.value];

    if (filters?.job_type?.value) {
      parts.push(filters.job_type.value.toLowerCase());
    }

    const location = buildLocationString(filters);
    const baseString = parts.filter(Boolean).join(' ');

    return location ? `${baseString} ${location}` : baseString;
  };

  const buildSalaryString = salary => {
    return salary?.value ? `Lương ${salary.value}` : null;
  };

  const buildExperienceString = experience => {
    if (!experience?.value) return null;

    return experience.id === NOT_EXPERIENCE_ID
      ? `${experience.value} kinh nghiệm`
      : `Kinh nghiệm ${experience.value}`;
  };

  const buildEducationString = education => {
    return education?.value
      ? `Trình độ học vấn ${education.value.toLowerCase()}`
      : null;
  };

  const buildContractTypeString = contractType => {
    return contractType?.value
      ? `Hình thức làm việc ${contractType.value.toLowerCase()}`
      : null;
  };

  // Hàm xây dựng mảng gợi ý từ bộ lọc
  const buildSuggestionsFromFilters = filters => {
    if (!filters) return [];

    const filterCount = Object.keys(filters).length;

    // Case 1: filters ≤ 2 - Chỉ lấy subcategory
    if (filterCount <= 2) {
      return filters?.subcategory_id?.value
        ? [filters.subcategory_id.value]
        : [];
    }

    // Case 2: filter > 2 - Lấy các tiêu chí
    const suggestions = [];

    // Location + Job Type
    const hasLocationOrJobType =
      filters?.city_id || filters?.district_id || filters?.job_type;

    if (hasLocationOrJobType) {
      const jobTypeString = buildJobTypeString(filters);
      if (jobTypeString) {
        suggestions.push(jobTypeString);
      }
    }

    // Salary
    const salaryString = buildSalaryString(filters?.salary);
    if (salaryString) {
      suggestions.push(salaryString);
    }

    // Experience
    const experienceString = buildExperienceString(filters?.experience);
    if (experienceString) {
      suggestions.push(experienceString);
    }

    // Education
    const educationString = buildEducationString(filters?.education);
    if (educationString) {
      suggestions.push(educationString);
    }

    // Contract Type
    const contractTypeString = buildContractTypeString(filters?.contract_type);
    if (contractTypeString) {
      suggestions.push(contractTypeString);
    }

    return suggestions;
  };

  const cleanQueryString = obj => {
    const newObj = { ...obj };
    for (let prop in newObj) {
      if (!newObj[prop] || newObj[prop] == 0) {
        delete newObj[prop];
      }
    }
    return newObj;
  };

  const transformArrayToStringInt = obj => {
    return Object.fromEntries(
      Object.entries(obj).map(([key, value]) => {
        if (Array.isArray(value)) {
          return [key, value.map(Number).join(',')];
        }

        if (value && typeof value === 'object' && 'max' in value) {
          return [key, `${Number(value.min)}-${Number(value.max)}`];
        }
        return [key, value];
      })
    );
  };

  const getSelf = async () => {
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });
    }
  };

  const onSubmit = async data => {
    if (data.email) {
      const params = transformArrayToStringInt(detail);

      const resp = await userServices.writeLogsEmail(
        cleanQueryString({
          ...params,
          email: data.email,
          site_id: Constant.siteId
        })
      );
      if (resp.success) {
        toast.success(resp.data.message);
        setIsActiveToggle(true);
        getSelf();
        onClose();
      } else {
        toast.error(resp.error.message);
      }

      console.log('ninh');
    }
  };

  const renderBody = () => {
    if (authorized) {
      return (
        <EmailContent
          onSubmit={onSubmit}
          onClose={onClose}
          self={self}
          titleBody={titleBody}
          suggest={suggest}
        />
      );
    } else {
      return (
        <NoLogin
          onClose={onClose}
          setOpenLogin={setOpenLogin}
          setStep={setStep}
          setReturnUrl={setReturnUrl}
          setIsTracking={setIsTracking}
        />
      );
    }
  };

  return (
    <Popup
      open={open}
      width="480px"
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      closeWhenClickOutside={false}
      body={renderBody()}
    />
  );
};

export default EmailPopup;
