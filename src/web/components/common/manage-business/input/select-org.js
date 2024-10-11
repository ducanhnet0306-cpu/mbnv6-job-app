import { device } from '@/styles/break-points';
import React from 'react';
import styled from 'styled-components';
const selectedColor = 'rgba(8, 74, 185, 1)';
const borderColor = 'rgba(218, 220, 223, 1)';

const ShortListWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 8px;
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

const SelectOrg = props => {
  const { item, watch, setValue, setOrgData, resetInput } = props;

  const changeBusiness = id => {
    if (resetInput) {
      resetInput();
    }
    setOrgData({});
    setValue(item.name, id);
  };

  return (
    <ShortListWrapper>
      {item?.label && (
        <div className="label">
          {item.label} {item.is_required && <span> * </span>}{' '}
        </div>
      )}

      <ListOption>
        {item.options.map((option, index) => {
          const active = watch(item.name) === option.id;
          return (
            <ItemOption
              key={option.id || index}
              active={active}
              onClick={() => changeBusiness(option.id)}
            >
              <div className="icon">
                {active && <span className="active"></span>}
              </div>
              <div className="label">{option.label}</div>
            </ItemOption>
          );
        })}
      </ListOption>
    </ShortListWrapper>
  );
};

export default SelectOrg;
