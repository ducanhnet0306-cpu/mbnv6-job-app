import React from 'react';
import { Level2Wrapper, LevelContent, LevelContentItem } from './style';

const Level2 = () => {
  return (
    <Level2Wrapper>
      <LevelContent>
        <LevelContentItem>
          <div className="title">
            <span className="circle"></span>
            <span className="content">
              Giấy phép kinh doanh <span className="required">*</span>
            </span>
          </div>
        </LevelContentItem>
      </LevelContent>
    </Level2Wrapper>
  );
};

export default Level2;
