import { device, size } from '@/styles/break-points';
import queryString from 'query-string';
import { useEffect, useState } from 'react';
import styled from 'styled-components';

export const CandidatesFilterWrapper = styled.div`
  margin-bottom: 16px;
  padding: 0 24px;
  ${device.down.lg`
    margin-top: 8px;
    padding: 0 12px;
  `}
`;

const CandidatesFilterAdvanceWrapper = styled.div`
  width: 100%;
  display: flex;
  gap: 10px;

  .item-filter {
    border-radius: 8px;
    border: 1px solid #ecedef;
    height: 40px;
  }

  .button-filter {
    padding: 8px;
    color: #000;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
    background-color: transparent;
    text-align: left;
    position: relative;
    width: 25%;
    display: flex;
    align-items: center;
    justify-content: space-between;

    img {
      ${device.down.lg`
        width: 16px;
        height: 16px;
      `}
    }

    .label {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  @media (max-width: ${size.lg}px) {
    .button-filter {
      &.job_types {
        width: 115px;
      }

      &.classified_id,
      &.status_id {
        width: 100px;
      }
    }
  }
`;

const InputSearchWrapper = styled.div`
  ${device.down.lg`
    display: none;
  `}
  position: relative;
  border: none !important;
  width: 25%;
  &:after {
    position: absolute;
    content: '';
    background-image: url('/icons/search-icon.svg');
    background-size: cover;
    background-repeat: no-repeat;
    background-color: var(--state-white);
    border: none;
    width: 16px;
    height: 16px;
    right: 10px;
    top: 12px;
  }
`;

const Input = styled.input`
  box-sizing: border-box;
  outline: none;
  padding-left: 8px;
  padding-right: 30px;
  border-radius: 8px;
  border: 1px solid #ecedef;
  width: 100%;
  height: 100%;

  &:placeholder {
    text-overflow: ellipsis;
    color: #b1b3b5;
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
  }
  &:placeholder-shown {
    text-overflow: ellipsis;
  }
`;

export const CandidatesFilterAdvance = props => {
  const {
    list,
    setActiveFilterModal,
    setActiveFilterCheckboxModal,
    setItem,
    params,
    setParams,
    candidateFilterConfig,
    handleKeyword,
    valueInput,
    setValueInput
  } = props;

  useEffect(() => {
    const { keyword } = queryString.parse(location.search);

    if (keyword) {
      setValueInput(keyword);
    }
  }, []);

  const handleClick = item => {
    setItem(item);
    if (item.type == 'status_id') {
      setActiveFilterCheckboxModal(true);
    } else {
      setActiveFilterModal(true);
    }
  };

  const showLabel = item => {
    let objectRender = candidateFilterConfig[item.type];
    let label = item.label;

    if (item.type == 'status_id') {
      const status_ids = params.status_ids;

      if (status_ids.length > 0) {
        if (objectRender) {
          const labels =
            status_ids.map(s => objectRender.find(o => o.id == s)?.name) || [];
          label = labels.join(', ');
        }
      }
    } else {
      let id = params[item.code];

      for (const key in objectRender) {
        if (objectRender[key].id == id) {
          label = objectRender[key].name;
        }
      }
    }

    return label;
  };

  const handleChangeInput = e => {
    handleKeyword(e.target.value);
    setValueInput(e.target.value);
  };

  return (
    <CandidatesFilterAdvanceWrapper>
      {list.map(item => (
        <button
          key={item.id}
          type="button"
          className={`item-filter button-filter ${item.code}`}
          onClick={() => handleClick(item)}
        >
          <div className="label">{showLabel(item)}</div>

          <img src="/icons/chevron-down.svg" width={20} height={20} alt="" />
        </button>
      ))}

      <InputSearchWrapper className="item-filter">
        <Input
          placeholder="Nhập email, số điện thoại"
          onChange={handleChangeInput}
          value={valueInput}
        />
      </InputSearchWrapper>
    </CandidatesFilterAdvanceWrapper>
  );
};

const CandidatesFilterQuickWrapper = styled.div`
  display: flex;
  align-items: center;

  .options-wrapper {
    display: flex;
    align-items: center;
    margin-right: 16px;
  }

  input {
    width: 20px !important;
    height: 20px !important;
    background-color: var(--state-white);
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
    border: 1px solid var(--cement-light);
    appearance: none;
    margin: 0px 4px 0px 0px;
    padding: 0;
    border-radius: 50%;
    cursor: pointer;

    &:checked {
      background-color: #084ab9;
      border-color: #084ab9;
      box-shadow: 0 0 0 1px #084ab9 !important;
      border: 4px solid var(--state-white) !important;
    }

    &:disabled {
      outline-color: var(--cement-light) !important;
    }
  }

  label {
    font-size: 14px;
    margin-left: 4px;
    font-weight: 400;
    cursor: pointer;
  }

  ${device.down.lg`
    margin-top: 16px;
  `}
`;

export const CandidateFilterQuick = props => {
  const { list, params, setParams } = props;

  const handleClick = id => {
    let temp = { ...params };
    temp.read_type = id;
    temp.page = 1;
    setParams(temp);
  };

  return (
    <CandidatesFilterQuickWrapper>
      {list.map(item => (
        <div
          key={item.id}
          className="options-wrapper"
          onClick={() => handleClick(item.id)}
        >
          <input
            checked={params.read_type == item.id}
            name="options"
            type="radio"
            id={`item-${item.id}`}
            onChange={() => {}}
          />
          <label htmlFor={`item-${item.id}`}>{item.label}</label>
        </div>
      ))}
    </CandidatesFilterQuickWrapper>
  );
};
