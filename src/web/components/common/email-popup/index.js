import Popup, { PopupType } from '../popup';
import { useAppContext } from '@/context';
import EmailContent from './email-content';
import { Constant } from '@/resources';
import { userServices } from '@/services';
import { toast } from 'react-toastify';
import NoLogin from './no-login';
import { useEffect, useState } from 'react';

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
    if (filters) {
      if (Object.keys(filters || {}).length <= 2) {
        setSuggest([filters?.subcategory_id.value]);
      } else {
        const result = [];
        if (filters?.city_id || filters?.district_id || filters?.job_type) {
          const string = [];
          string.push(filters?.category_id?.value);
          if (filters?.job_type?.value) {
            string.push(filters?.job_type?.value.toLowerCase());
          }

          const location = [];
          if (filters?.district_id?.value) {
            location.push(filters?.district_id.value.toLowerCase());
          }

          if (filters?.city_id?.value) {
            location.push(filters?.city_id.value);
          }

          let stringJoin = string.join(' ');
          if (location.length > 0) {
            stringJoin += ' ' + location.join(', ');
          }
          result.push(stringJoin);
        }

        if (filters?.salary) {
          const string = `Lương ${filters?.salary?.value}`;
          result.push(string);
        }

        if (filters?.experience) {
          let string = '';
          if (filters?.experience.id == 607) {
            string = `${filters?.experience?.value} kinh nghiệm`;
          } else {
            string = `Kinh nghiệm ${filters?.experience?.value}`;
          }
          result.push(string);
        }

        if (filters?.education) {
          const string = `Trình độ học vấn ${filters?.education?.value.toLowerCase()}`;
          result.push(string);
        }

        setSuggest(result);
      }
    }
  }, [filters]);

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
        job_type: detail?.job_types[0],
        contract_types: detail?.job_contract_type_name || '',
        salary_types: detail?.job_salary_type_name || '',
        salary: detail?.job_salary_type,
        education: detail?.job_education,
        experience: detail?.job_experience
      };

      const resp = await userServices.writeLogsEmail(params);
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
