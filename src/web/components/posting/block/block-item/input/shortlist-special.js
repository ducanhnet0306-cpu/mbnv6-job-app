import { useEffect, useState } from 'react';
import { Constant } from 'resources';
import styled from 'styled-components';
import { device } from 'styles/break-points';
import { useAppContext } from '@/context';
import { userServices } from '@/services';
import { userAction } from '@/context/actions/user-action';

const selectedColor = 'rgba(8, 74, 185, 1)';
const borderColor = 'rgba(218, 220, 223, 1)';

const ShortListWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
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

export const InputShortListSpecial = props => {
  const {
    item,
    record,
    setRecord,
    actionSaveLocalStore,
    setVerifyBusiness,
    isEdit
  } = props;

  let {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [options, setOptions] = useState([]);
  const [warningBusiness, setWarningBusiness] = useState(false);

  useEffect(() => {
    if (!!record?.job_business_type) {
      openModalVerifyBusiness(record?.job_business_type, self);
    }
  }, []);

  useEffect(() => {
    if (isEdit && !!record?.job_business_type) {
      let recordTemp = { ...record };
      recordTemp = {
        ...recordTemp,
        job_business_type: record.job_business_type
      };

      setRecord(prevState => ({ ...prevState, ...recordTemp }));
    }
  }, [isEdit, record?.job_business_type]);

  useEffect(() => {
    if (item?.options?.length > 0) {
      let list = item.options;
      // Doanh nghiệp đã xác thực - Chỉ có Doanh nghiệp

      if (isOnlyTypeBusiness(self)) {
        if (isEdit && !record?.is_company) {
          list = item.options;
        } else {
          list = item.options.filter(
            item => item.id === Constant.job_business_type.business.code
          );
        }
      }
      setOptions(list);
    }
  }, [item, self]);

  useEffect(() => {
    if (item?.options?.length > 0 && !record?.job_business_type) {
      let optionId = Constant.job_business_type.personal.code;
      // Trường hợp doanh nghiệp đã xác thực
      if (isOnlyTypeBusiness(self)) {
        optionId = Constant.job_business_type.business.code;
      }
      setRecord(prevState => ({
        ...prevState,
        job_business_type: optionId
      }));

      if (actionSaveLocalStore) {
        actionSaveLocalStore();
      }
    }
  }, [options, self, record]);

  /**
   *
   * @param {*} info thông tin user
   * @returns true: User đã có thông tin DN hoặc org_level >= 2
   */
  const isOnlyTypeBusiness = info =>
    info?.[Constant.status_business.field] ==
      Constant.status_business.status_value.approved ||
    info?.[Constant.status_business.field] ==
      Constant.status_business.status_value.is_business;

  const changeBusiness = code => {
    // if (record.is_anonymous) {
    //   return;
    // }
    if (code === record.job_business_type) {
      return;
    }
    setWarningBusiness(false);
    setRecord(prevState => ({
      ...prevState,
      job_business_type: code
    }));

    if (actionSaveLocalStore) {
      actionSaveLocalStore();
    }
    // Nếu chọn Doanh Nghiệp gọi lại thông tin của user
    if (code === Constant.job_business_type.business.code) {
      getSelf(code);
    }
  };

  /**
   *
   * @param {*} code type job_business_type
   * @param {*} data user info
   * @returns
   */
  const openModalVerifyBusiness = (code, data) => {
    if (code === Constant.job_business_type.business.code) {
      /**
       * Doanh nghiệp đang chờ duyệt
       */
      if (
        data?.[Constant.status_business.field] ==
        Constant.status_business.status_value.waiting
      ) {
        setWarningBusiness(true);
        return;
      }

      /**
       * Doanh nghiệp  chưa được xác thực
       */

      if (
        data?.[Constant.status_business.field] ==
        Constant.status_business.status_value.reject
      ) {
        setVerifyBusiness(true);
        return;
      }
    }
  };

  // Get thông tin user
  const getSelf = async code => {
    const resp = await userServices.getSelf();

    if (resp.success) {
      const data = {
        ...resp.data
      };

      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...data } }
      });
      // Kiểm tra thông tin Doanh nghiệp của user
      openModalVerifyBusiness(code, data);
    }
  };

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
      {warningBusiness &&
        self?.[Constant.status_business.field] ==
          Constant.status_business.status_value.waiting && (
          <span className="verified-business">
            *Thông tin doanh nghiệp sẽ được hiển thị tại chi tiết tin sau khi
            được xét duyệt.
          </span>
        )}
    </ShortListWrapper>
  );
};
