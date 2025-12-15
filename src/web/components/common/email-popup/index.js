import Popup, { PopupType } from '../popup';
import { useAppContext } from '@/context';
import EmailContent from './email-content';
import { Constant } from '@/resources';
import { userServices } from '@/services';
import { toast } from 'react-toastify';
import NoLogin from './no-login';

const EmailPopup = ({
  open,
  onClose,
  setIsActiveToggle,
  detail,
  self,
  isShowDetail = false,
  setOpenLogin,
  setStep,
  setReturnUrl,
  setIsTracking
}) => {
  const {
    state: {
      common: { isMobile },
      user: { authorized }
    }
  } = useAppContext();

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
          isShowDetail={isShowDetail}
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
