import { useCallback, useEffect, useImperativeHandle, useState } from 'react';
import { Constant } from '@/resources';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { useAppContext } from '@/context';
import { userServices } from '@/services';
import { userAction } from '@/context/actions/user-action';
import RenderBusinessInfo from '@/components/posting/verify-business';

const selectedColor = 'rgba(8, 74, 185, 1)';
const borderColor = 'rgba(218, 220, 223, 1)';

const ShortListWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
  .label {
    font-size: 14px;
    font-weight: 700;
    span {
      color: #c8152b;
    }
  }
  .verified-business {
    font-size: 14px;
    font-weight: 400;
    color: #808089;
  }
  .error-business-type {
    color: #c8152b;
    font-size: 12px;
    line-height: 18px;
    font-weight: 400;
  }
`;

const ListOption = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-content: center;
`;

const ItemOption = styled.div`
  border-radius: 20px;
  border: 1px solid;
  border-color: ${props =>
    props.active ? `${selectedColor}` : ` ${borderColor}`};
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 5px 16px 5px 8px;
  background-color: ${props => props.active && '#ECF6FE'};
  gap: 4px;
  cursor: pointer;
  .icon {
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid;
    border-radius: 50%;
    border-color: ${props =>
      props.active ? `${selectedColor}` : ` ${borderColor}`};

    background-color: #ffff;
    .active {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background-color: ${selectedColor};
    }
  }
  .label {
    font-size: 14px;
    font-weight: 400;
    color: ${props => (props.active ? `${selectedColor}` : `#000000`)};
    ${device.down.lg`
     font-size: 13px;
  `}
  }
`;

const ErrorJobBusiness = isReject =>
  isReject
    ? 'Bạn cần sửa lỗi vi phạm doanh nghiệp trước hoặc chuyển qua cá nhân'
    : 'Không thể đăng tin với tư cách Công ty khi chưa có thông tin doanh nghiệp';

const businessTypes = [
  {
    id: Constant.job_business_type.business.code,
    name: Constant.job_business_type.business.name
  },
  {
    id: Constant.job_business_type.personal.code,
    name: Constant.job_business_type.personal.name
  }
];

const idBusinessType = Constant.job_business_type.business.code;

/**
 * Những trạng thái user: Đã có TTDN và đang chờ duyệt
 */
const orgStatus = [
  Constant.status_business.status_value.waiting,
  Constant.status_business.status_value.approved,
  Constant.status_business.status_value.is_business
];

export const InputShortListSpecial = props => {
  const {
    item,
    record,
    setRecord,
    actionSaveLocalStore,
    isEdit,
    errorBusinessRef
  } = props;

  let {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [options, setOptions] = useState([]);

  const [error, setError] = useState('');

  useEffect(() => {
    const isFiled = Object.hasOwn(record, Constant.posting.job_business_type);
    if (!isFiled) {
      setRecord(prevState => ({
        ...prevState,
        job_business_type: idBusinessType
      }));

      actionSaveLocalStore();
    }
  }, [record?.job_business_type, actionSaveLocalStore]);

  useImperativeHandle(
    errorBusinessRef,
    () => {
      return {
        setError() {
          const hasBusinessInfo = isOnlyTypeBusiness(self);

          const isOrgRejected =
            self?.[Constant.status_business.field] ==
            Constant.status_business.status_value.org_rejected;

          //submit lỗi khi chưa có TTDN hoặc TTDN bị vi phạm
          if (
            !hasBusinessInfo &&
            record?.job_business_type ==
              Constant.job_business_type.business.code
          ) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setError(ErrorJobBusiness(isOrgRejected));
            return { isErrorBusiness: true };
          }
          return { isErrorBusiness: false };
        },
        ClearError() {
          setError('');
        }
      };
    },
    [self, record, self]
  );

  useEffect(() => {
    let list =
      isEdit && !record?.is_company
        ? businessTypes
        : isOnlyTypeBusiness(self)
        ? businessTypes.filter(
            item => item.id === Constant.job_business_type.business.code
          )
        : businessTypes;

    setOptions(list);
    // clear error
    if (isOnlyTypeBusiness(self) && error) {
      errorBusinessRef.current.ClearError();
    }
  }, [item, self, error, isEdit]);

  /**
   *
   * @param {*} info thông tin user
   * @returns true: User đã có thông tin DN
   */
  const isOnlyTypeBusiness = useCallback(info => {
    return orgStatus.includes(info?.[Constant.status_business.field]);
  }, []);

  const changeBusiness = code => {
    if (code === record.job_business_type) {
      return;
    }
    errorBusinessRef.current.ClearError();

    setRecord(prevState => ({
      ...prevState,
      job_business_type: code
    }));

    actionSaveLocalStore();

    if (code == Constant.job_business_type.business.code) {
      getSelf();
    }
  };

  // Get thông tin user
  const getSelf = async () => {
    const resp = await userServices.getSelf();
    const filedName = Constant.status_business.field;
    if (resp.success) {
      const data = {
        ...resp.data
      };
      if (data?.[filedName] != self?.[filedName]) {
        dispatch({
          type: userAction.LOGIN,
          payload: { self: { ...data } }
        });
      }
    }
  };

  const actionReload = useCallback(() => {
    getSelf();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [getSelf]);

  return (
    <ShortListWrapper>
      {item?.label && (
        <div className="label">
          {item.label} {item.is_required && <span> * </span>}
        </div>
      )}

      <ListOption>
        {options.map((option, index) => {
          const active = record?.job_business_type === option.id;
          return (
            <ItemOption
              key={option.id || index}
              active={active}
              onClick={() => changeBusiness(option.id)}
            >
              <div className="icon">
                {active && <span className="active"></span>}
              </div>
              <div className="label">{option.name}</div>
            </ItemOption>
          );
        })}
      </ListOption>

      {error && <span className="error-business-type">{error}</span>}

      {record?.job_business_type === idBusinessType && (
        <RenderBusinessInfo
          status={self?.[Constant.status_business.field]}
          actionReload={actionReload}
          recordBusinessType={record?.job_business_type}
        />
      )}
    </ShortListWrapper>
  );
};
