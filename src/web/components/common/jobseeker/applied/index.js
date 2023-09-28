import React from 'react';
import { AppliedHeader, AppliedList, AppliedWrapper, Seen } from './style';
import CommonJobItem from '../../common-job-item';

const Applied = props => {
  const { items = [], categoryConfig } = props;

  return (
    <AppliedWrapper>
      <AppliedHeader>Tin đăng đã ứng tuyển</AppliedHeader>
      <AppliedList>
        {items &&
          items.map((item, index) => {
            return (
              <>
                <CommonJobItem
                  key={item.id}
                  item={item}
                  hasSplit={index < items.length - 1}
                  categoryConfig={categoryConfig}
                  isShowRead={true}
                />
              </>
            );
          })}
      </AppliedList>
    </AppliedWrapper>
  );
};

export default Applied;
