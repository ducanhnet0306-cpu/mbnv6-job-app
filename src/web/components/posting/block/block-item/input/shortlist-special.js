import { useEffect, useRef, useState } from 'react';
import { Constant, Resources } from 'resources';
import styled, { css } from 'styled-components';
import { device } from 'styles/break-points';

import BusinessContent from './business-content';
import { useAppContext } from '@/context';

const InputPlaceholder = styled.span`
  position: absolute;
  left: 0;
  top: 0;
  padding: 0 10px;
  background: #fff;
  font-size: 12px;
  color: #b1b3b5;
  transform: translate(14px, -12px);
  transform-origin: left top;
  transition:
    color 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    transform 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    max-width 200ms cubic-bezier(0, 0, 0.2, 1) 0ms;
  z-index: 1;
  pointer-events: none;
  user-select: none;
  transition: all 0.2s;
  span {
    color: #c8152b;
  }
  &::disabled {
    color: rgba(0, 0, 0, 0.15);
    span {
      color: rgba(0, 0, 0, 0.15);
    }
  }
  &.disabled {
    background: linear-gradient(to bottom, var(--state-white), #f4f3f6);
  }
`;

const InputWrapper = styled.div`
  width: calc(100% - 4px);
  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    margin-bottom: 34px !important;
    opacity: 1 !important;
  }
  margin-bottom: 24px;
  cursor: pointer;
  height: 46px;
  border: 1px solid #dadcdf;
  border-radius: 8px;
  position: relative;
  transition: all 0.2s;
  .input-number {
    padding: 13px 9px 13px 13px;
    display: block;
    min-width: 0px;
    width: 100%;
    height: 100%;
    border: 0px;
    background: transparent;
    cursor: text;
    ${device.down.lg`
      font-size: 14px;
    `}
  }
  &.disabled {
    cursor: not-allowed;
    border: 1px solid rgba(0, 0, 0, 0.05);
    background-color: #f4f3f6;
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }
`;

const InputSelectWrapper = styled.div`
  padding: 13px 0 13px 13px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-width: 0px;
  width: 100%;
  height: 100%;
  border: 0px;
  background: transparent;
  .value {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
    width: calc(100% - 44px);
    &.disabled {
      color: rgba(0, 0, 0, 0.15);
    }
  }
  small {
    background: #e6f7f0;
    border-radius: 10px;
    padding: 0 8px;
    color: #078959;
    font-size: 12px;
    margin-left: 16px;
  }
`;

const SelectOption = styled.div`
  position: absolute;
  top: calc(100% + 5px);
  left: 0;
  width: 100%;
  border-radius: 8px;
  background-color: var(--state-white);
  box-shadow: 0px 1px 4px 0px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  border: 1px solid #ecedef;
  button {
    text-align: left;
    background-color: var(--state-white);
    width: 100%;
    display: block;
    padding: 8px 16px;
    color: var(--dark-darkest);
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
    &:hover {
      background-color: var(--rug-lightest);
    }
    &:first-child {
      border-top-left-radius: 8px;
      border-top-right-radius: 8px;
      border-bottom: 1px solid #ecedef;
    }
    &:last-child {
      border-bottom-left-radius: 8px;
      border-bottom-right-radius: 8px;
    }
  }
`;

const ShortListWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const BusinessInformationWrapper = styled.div`
  width: calc(100% - 4px);
  border: 1px solid transparent;
  border-radius: 8px;
  ${props => (props.maxWidth ? 'max-width: 400px;' : '')}
  .wrapper {
    display: flex;
    align-items: end;
    border-radius: 8px;
    border: 1px solid
      ${props =>
        props.borderBadge ? props.borderBadge : 'var(--cement-lighter)'};
    background-color: #ffffff;
    padding: 36px 12px 12px;
    min-height: 136px;
    position: relative;

    .image-wrapper {
      width: 80px;
      height: 80px;
      border-radius: 8px;
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
      }
    }
    .infor {
      width: calc(100% - 80px);

      p {
        color: #000000;
        font-size: 12px;
        font-style: normal;
        font-weight: 700;
        line-height: 150%;
      }
      h5 {
        color: #000000;
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 150%;
        margin: 4px 0;
        min-height: 48px;
      }
      button {
        border: none;
        background: none;
        color: #0b74e5;
        font-size: 12px;
        font-weight: 400;
        line-height: 150%;
        text-decoration-line: underline;
      }
    }
  }
`;

const LoadingWrapper = styled.div`
  background-color: #ffe880;
  border-radius: 40px;
  padding: 4px 8px;
  display: inline-flex;
  margin-bottom: 8px;
  img {
    width: 16px;
    height: 16px;
    margin-right: 4px;
  }
  span {
    color: #000;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    white-space: nowrap;
  }
`;

const ErrorWrapper = styled(LoadingWrapper)`
  background-color: #ffb8bc;
`;

const ValidWrapper = styled(LoadingWrapper)`
  background-color: #78da90;
`;

const WrapperSelect = styled.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
`;

const IconBusiness = icon =>
  `${Resources.images.staticUrl}/images/post/type-business/${icon}.svg`;
const IconBusinessActive = icon =>
  `${Resources.images.staticUrl}/images/post/type-business/${icon}-active.svg`;

const IconActive = `${Resources.images.staticUrl}/images/post/active-icon.svg`;
const SelectItem = styled.div`
  width: 120px;
  height: 101px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: solid 1px ${props => (props.active ? '#0671CA' : '#ECEDEF')};
  background-color: ${props => (props.active ? '#ECF6FE' : 'transparent')};

  background-repeat: no-repeat;
  cursor: pointer;
  .main {
    display: flex;
    flex-direction: column;
    gap: 6px;
    align-items: center;

    .icon-business {
      width: 40px;
      height: 40px;
      background-image: url(${props => IconBusiness(props.icon)});
      ${props =>
        props.active &&
        css`
          background-image: url(${props => IconBusinessActive(props.icon)});
        `}
    }
    .tag-name {
      font-size: 14px;
      font-size: 400;
    }
  }
  &:hover {
    background-color: #ecf6fe;
    border: solid 1px #0671ca;
  }
`;
const WrapperBadge = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  .status {
    font-size: 12px;
    font-weight: 700;
    color: ${props => (props.color ? props.color : '#ffffff')};
  }
  background-color: ${props => props.bg && props.bg};
  border-radius: 8px 0px 8px 0px;
  padding: 4px 12px;
`;

const LabelOptions = {
  [Constant.job_business_type.business.code]: {
    label: 'Tên doanh nghiệp',
    placeholder: 'Tên doanh nghiệp',
    disable: false
  },
  [Constant.job_business_type.personal.code]: {
    label: 'Vai trò đăng tin',
    placeholder: 'Nhà tuyển dụng cá nhân',
    disable: true
  }
};

const TypesCode = {
  is_approved: 'is_approved',
  is_invalid: 'is_invalid',
  valid: 'valid',
  pending: 'pending'
};

const StatusDefault = {
  [TypesCode.is_approved]: {
    label: 'Đã được duyệt',
    backgroundColor: '#078959'
  },
  [TypesCode.pending]: {
    label: 'Đang chờ duyệt',
    backgroundColor: '#F6E445',
    color: '#000000'
  },
  [TypesCode.is_invalid]: {
    label: '',
    backgroundColor: '#BF1D28'
  }
};

const optionBusiness = [
  {
    id: 797,
    name: 'Cá nhân'
  },
  {
    id: 796,
    name: 'Doanh nghiệp'
  }
];

export const InputShortListSpecial = props => {
  const { item, record, setRecord, setActiveBusiness, refFormBusiness } = props;

  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [options, setOptions] = useState([]);

  useEffect(() => {
    if (item?.options?.length > 0) {
      setOptions(optionBusiness);
    }
  }, [item]);

  const changeBussiness = code => {
    if (record.is_anonymous) {
      return;
    }
    if (code !== record.job_business_type) {
      let temp = { ...record };
      temp.job_business_type = code;
      setRecord(temp);
    }
  };

  const labelFiled = record?.job_business_type
    ? LabelOptions[record?.job_business_type]
    : LabelOptions[Constant.job_business_type.business.code];

  return (
    <ShortListWrapper>
      <WrapperSelect>
        {options.length > 0 && (
          <>
            {options.map((item, key) => (
              <SelectItem
                active={item.id === record?.job_business_type}
                icon={item.id}
                onClick={() => changeBussiness(item.id)}
                key={item.id}
              >
                <div className="main">
                  <span className="icon-business"></span>

                  <span className="tag-name">{item.name}</span>
                </div>
              </SelectItem>
            ))}
          </>
        )}
      </WrapperSelect>
      {record?.job_business_type == Constant.job_business_type.personal.code ? (
        <InputWrapper
          id={item.name}
          className={labelFiled.disable && 'disabled'}
        >
          <InputPlaceholder
            isShow={true}
            className={labelFiled.disable && 'disabled'}
          >
            {labelFiled.label}
            {item.is_required && <span>*</span>}
          </InputPlaceholder>
          <InputSelectWrapper className={labelFiled.disable && 'disabled'}>
            <span className="value">
              {self.has_business &&
              record.job_business_type ==
                Constant.job_business_type.business.code
                ? self.business.name
                : labelFiled.placeholder}
            </span>
          </InputSelectWrapper>
        </InputWrapper>
      ) : (
        <BusinessContent
          record={record}
          item={item}
          labelFiled={labelFiled}
          setActiveBusiness={setActiveBusiness}
          refFormBusiness={refFormBusiness}
        />
      )}
    </ShortListWrapper>
  );
};

const InforBusinessBadge = ({ statusCurrent }) => {
  return (
    <WrapperBadge
      bg={statusCurrent.backgroundColor}
      color={statusCurrent.color}
    >
      <span className="status">{statusCurrent.label}</span>
    </WrapperBadge>
  );
};

export const InforBusinessSpecial = ({ callback, self, maxWidth }) => {
  const defaultImage = `${Resources.images.staticUrl}/images/post/default-business.png`;
  const nameStatus = () => {
    let statusCode = '';
    if (self.business.is_approved) {
      if (self.business.is_invalid) {
        let status = {};
        status = StatusDefault[TypesCode.is_invalid];
        status = {
          ...status,
          label: self?.business?.invalid_label ?? ''
        };
        statusCode = status;
      } else {
        statusCode = StatusDefault[TypesCode.is_approved];
      }
    } else {
      statusCode = StatusDefault[TypesCode.pending];
    }
    return statusCode;
  };

  const statusCurrent = self?.has_business && nameStatus();

  return (
    <BusinessInformationWrapper
      maxWidth={maxWidth}
      isBlur={self.business?.is_approved && self.business?.is_invalid}
      borderBadge={statusCurrent.backgroundColor}
    >
      <div className="wrapper">
        {self?.has_business && (
          <InforBusinessBadge statusCurrent={statusCurrent} />
        )}

        <div className="infor">
          <p>Thông tin doanh nghiệp</p>
          <h5>{self.has_business ? self.business.name : ''}</h5>
          {self.has_business && self.business?.is_approved && (
            <button className="edit" type="button" onClick={callback}>
              Chỉnh sửa
            </button>
          )}
        </div>
        <div className="image-wrapper">
          <img
            src={
              self.has_business
                ? self.business.image || defaultImage
                : defaultImage
            }
            alt=""
          />
        </div>
      </div>
    </BusinessInformationWrapper>
  );
};
