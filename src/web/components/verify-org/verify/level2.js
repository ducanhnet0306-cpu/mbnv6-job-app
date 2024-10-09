import React, { useState } from 'react';
import { Level2Wrapper, LevelContent, LevelContentItem } from './style';
import { Button, ButtonVariant, Input } from '@/components/common/form';
import Image from 'next/image';

const Level2 = () => {
  const [personalEmail, setPersonalEmail] = useState('');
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
          <div className="value">
            <Button
              variant={ButtonVariant.outline}
              onClick={() => {}}
              style={{ width: '97px', height: '32px' }}
            >
              <Image
                src="/icons/20/upload-icon.svg"
                width={20}
                height={20}
                alt="upload icon"
              />
              <span>Tải lên</span>
            </Button>

            <span className="note">
              Chấp nhận định dạng pdf, jpeg, png, và dung lượng &#60; 10mb
            </span>
          </div>
        </LevelContentItem>

        <LevelContentItem>
          <div className="title">
            <span className="circle"></span>
            <span className="content">
              Nhập email cá nhân <span className="required">*</span>
            </span>
          </div>
          <div className="value">
            <Input placeholder="Email cá nhân" value={personalEmail} />
          </div>
        </LevelContentItem>
      </LevelContent>
    </Level2Wrapper>
  );
};

export default Level2;
