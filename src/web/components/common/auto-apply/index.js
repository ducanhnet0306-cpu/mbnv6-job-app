import { jobseekerServices } from '@/services';
import { device } from '@/styles/break-points';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import { Switch } from '../form';
import RecommendAutoApply from './recommend-auto-apply';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { Constant } from '@/resources';

const AutoApplyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  border: 1px solid #aca2dc;
  background-color: #f3f1fe;
  border-radius: 8px;
  padding: 12px;
  width: 30%;
  position: relative;

  ${device.down.md`
    width: 100%;
  `}
`;

const TitleWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;

  > span {
    font-weight: 600;
    font-size: 16px;
    line-height: 150%;
  }
  .switch {
    &.disabled {
      opacity: 0.5;
    }
  }
`;

const Times = styled.div`
  font-size: 10px;
  line-height: 150%;

  background-color: #fff5c7;
  border-radius: 4px;
  padding: 2px 4px;
  width: fit-content;
`;

const AutoApply = ({
  jobseeker,
  renderContent,
  active,
  setActive,
  isShowTooltip,
  onOpenMail,
  onViewOffPopup,
  className = '',
  sourceCode
}) => {
  const { dispatch } = useAppContext();
  const [isHideAutoApply, setIsHideAutoApply] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsHideAutoApply(
      sessionStorage.getItem(Constant.storageKey.hidden_auto_apply)
    );
  }, []);
  const handleAutoApply = async email => {
    setLoading(true);
    if (!jobseeker?.apply_auto) {
      const res = await jobseekerServices.autoApply({
        apply_auto: true,
        email: email,
        off_reason: '',
        source_code: sourceCode
      });

      if (res.success) {
        await reloadJobseeker();
        toast.success('Bật tính năng tự động ứng tuyển thành công');
      } else {
        if (res?.error?.code == 'email_is_required') {
          onOpenMail();
        } else {
          toast.error(res?.error?.message);
        }
      }
    } else {
      // bật popup chọn lý do tắt tự động ứng tuyển
      onViewOffPopup();
    }
    setLoading(false);
  };

  const reloadJobseeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: { ...resp.data } }
      });
    }
  };

  const isJobTypeDelete =
    jobseeker?.job_types?.length === 1 && jobseeker?.is_job_type_delete;
  return (
    <AutoApplyWrapper className={className}>
      <TitleWrapper>
        <span>🔥 Ứng tuyển tự động</span>
        <Switch
          checked={jobseeker?.apply_auto}
          isSmall
          onChange={() =>
            !isJobTypeDelete && !loading && handleAutoApply(jobseeker?.email)
          }
          isAutoApply={true}
          className={`switch ${loading ? 'disable' : ''}`}
          isDisable={isJobTypeDelete}
        />
      </TitleWrapper>
      {renderContent && renderContent()}
      {jobseeker && jobseeker?.apply_auto && jobseeker?.expired_message && (
        <Times>{jobseeker?.expired_message}</Times>
      )}
      {jobseeker &&
        !jobseeker?.apply_auto &&
        active &&
        !isHideAutoApply &&
        isShowTooltip &&
        !isJobTypeDelete && (
          <RecommendAutoApply top="58px" right="12px" setActive={setActive} />
        )}
    </AutoApplyWrapper>
  );
};

export default AutoApply;

AutoApply.defaultProps = {
  jobseeker: {},
  active: false,
  setActive: () => void 0,
  isShowTooltip: false,
  onOpenMail: () => void 0,
  onViewOffPopup: () => void 0,
  className: ''
};
