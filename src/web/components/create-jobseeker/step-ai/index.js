import React, { useEffect, useState } from 'react';
import { formatDate } from '@/utils/common';
import { InputRender } from '@/components/common/recruit-ai/input-render';
import styled, { css } from 'styled-components';
import ViewDataAI from './input-ai';

const Wrapper = styled.div`
  display: flex;
  gap: 24px;
  flex-direction: column;
  h3 {
    font-size: 14px;
    font-weight: 700;

    line-height: 21px;
  }
  .content-label {
    display: flex;
    flex-direction: row;
    justify-content: space-between;

    .button-edit {
      text-decoration: underline;
      cursor: pointer;
      color: #084ab9;
      font-size: 13px;
      font-weight: 400;
    }
  }
  .required {
    color: #bf1d28;
  }
`;

const ExperienceContent = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;
  > span.dot {
    width: 12px;
    height: 12px;
    background-color: #d9d9d9;
    border-radius: 50%;
    margin-top: 4px;
  }
  > div.content {
    position: relative;
    padding-bottom: 10px;
    > h3.label {
      color: #64646d;
    }
    ${({ line }) =>
      line &&
      css`
        &::before {
          position: absolute;
          content: '';
          background-color: #d9d9d9;
          height: 70%;
          top: 12px;
          left: -17px;
          width: 1px;
        }
      `}
  }
`;

const ItemTimeLine = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 5px;

  span.date-time {
    font-size: 14px;
    font-weight: 400;
    color: #212325;
    line-height: 21px;
  }
`;

const StackEnd = styled.div`
  display: flex;
  width: 100%;
  justify-content: flex-end;
  > span.button-rehandle {
    color: #ffffff;
    background-color: #212325;
    padding: 5.5px 12px;
    border-radius: 8px;
    cursor: pointer;
  }
`;

const ExperienceAI = props => {
  const {
    dataStepAI,
    getValues,
    hasExperience,
    item,
    setValue,
    clearErrors,
    register,
    control,
    setError,
    jobConfig,
    watch,
    errors,
    reOnApplyJobAI,
    setAllowNext,
    setDataStepAI,
    trigger
  } = props;

  const [editInfo, setEditInfo] = useState(false);
  const [itemCurrent, setItemCurrent] = useState([]);
  const valuesHasExperiences = hasExperience && getValues('experiences');

  useEffect(() => {
    if (item?.length > 0) {
      let itemAll = hasExperience ? item[2] : item[1];
      let itemsRemoveLast = itemAll?.items?.slice(0, -1);
      itemAll = {
        ...itemAll,
        items: itemsRemoveLast
      };
      setItemCurrent(itemAll);
    }
  }, []);

  useEffect(() => {
    if (hasExperience) {
      const newValues = valuesHasExperiences.map(item => {
        let description = item.description;
        description = dataStepAI;
        return { ...item, description };
      });
      setValue('experiences', newValues);
    } else {
      setValue('skills', dataStepAI);
    }
  }, [hasExperience]);

  const filedValue = hasExperience
    ? getValues('experiences')
    : getValues('skills');

  const label = hasExperience
    ? 'Mô tả kinh nghiệm làm việc'
    : 'Mô tả kinh nghiệm làm việc';

  const handleEdit = () => {
    setEditInfo(true);
  };

  const ViewExperience = ({ experiences }) => {
    return (
      <div>
        {experiences.map((item, index) => {
          return (
            <ItemTimeLine key={index} className="item">
              <ExperienceContent
                line={experiences.length - 1 === index ? '' : 'line'}
              >
                <span className="dot"></span>
                <div className="content">
                  <h3 className="label">{item.company_name}</h3>
                  <span className="date-time">{`${formatDate(
                    item.start_date,
                    'MM/yyyy'
                  )} - ${formatDate(item.end_date, 'MM/yyyy')}`}</span>
                </div>
              </ExperienceContent>
            </ItemTimeLine>
          );
        })}
      </div>
    );
  };

  return (
    <Wrapper>
      <div className="content-label">
        {editInfo ? (
          <h3>Kinh nghiệm làm việc của bản thân?</h3>
        ) : (
          <h3>Kinh nghiệm làm việc của tôi</h3>
        )}

        {!editInfo && (
          <span className="button-edit" onClick={handleEdit}>
            Sửa nội dung
          </span>
        )}
      </div>

      {hasExperience && !editInfo && (
        <ViewExperience experiences={filedValue} />
      )}

      {editInfo && itemCurrent?.items?.length > 0 && (
        <InputRender
          item={itemCurrent}
          errors={errors}
          setValue={setValue}
          getValues={getValues}
          clearErrors={clearErrors}
          register={register}
          control={control}
          setError={setError}
          jobConfig={jobConfig}
          watch={watch}
          disableAdd={true}
          trigger={trigger}
        />
      )}

      <ViewDataAI
        value={dataStepAI}
        editInfo={editInfo}
        label={label}
        getValuesForm={getValues}
        setValuesForm={setValue}
        hasExperience={hasExperience}
        setAllowNext={setAllowNext}
        setDataStepAI={setDataStepAI}
        setEditInfo={setEditInfo}
        triggerForm={trigger}
      />

      <StackEnd>
        <span className="button-rehandle" onClick={reOnApplyJobAI}>
          💡 Làm lại
        </span>
      </StackEnd>
    </Wrapper>
  );
};

export default ExperienceAI;
