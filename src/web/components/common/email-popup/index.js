import Popup, { PopupType } from '../popup';
import { useAppContext } from '@/context';
import EmailContent from './email-content';
import { Constant } from '@/resources';
import { userServices } from '@/services';
import { toast } from 'react-toastify';
import NoLogin from './no-login';
import { useEffect, useState } from 'react';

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
  filters = null,
  pendingUrl = '',
  onAllowChangeUrl
}) => {
  const {
    state: {
      common: { isMobile },
      user: { authorized }
    }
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

  const onSubmit = async data => {
    if (data.email) {
      const params = {
        email: data.email,
        site_id: Constant.siteId,
        category_id: detail?.category_id,
        subcategory_id: detail?.subcategory_id,
        city_id: detail?.city_id,
        district_id: detail?.district_id,
        ward_id: detail?.ward_id,
        street_id: detail?.street_id,
        job_type: detail?.job_types?.[0] || detail?.job_type || 0,
        contract_types:
          detail?.job_contract_type || detail?.contract_type || '',
        salary_types: detail?.job_salary_type || '',
        salary: detail?.salary
          ? `${detail?.salary?.min}-${detail?.salary?.max}`
          : '',
        education: detail?.job_education || detail?.education,
        experience: detail?.job_experience || detail?.experience
      };

      const resp = await userServices.writeLogsEmail(cleanQueryString(params));
      if (resp.success) {
        toast.success(resp.data.message);
        setIsActiveToggle(true);
        onClose();
        if (pendingUrl && onAllowChangeUrl) {
          onAllowChangeUrl();
        }
      } else {
        toast.error(resp.error.message);
      }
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
