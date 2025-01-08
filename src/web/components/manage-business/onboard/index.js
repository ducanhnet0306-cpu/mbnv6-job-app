import React from 'react';
import {
  ImageDescription,
  LeftDescription,
  WrapperButton,
  WrapperOnboard
} from './styled';
import Image from 'next/image';
import { Resources } from '@/resources';
import { Button, ButtonVariant } from '@/components/common/form';

const OnboardData = {
  title:
    'Bằng cách tạo thông tin và xác minh thuộc doanh nghiệp, bạn sẽ nhận thêm các quyền lợi sau:',
  items: [
    {
      title: 'Xác thực cấp 2',
      items: [
        {
          id: 101,
          title: `Hiển thị tin đăng dưới dạng doanh nghiệp`
        },
        {
          id: 102,
          title: `Trang thông tin doanh nghiệp chuyên nghiệp`
        },
        {
          id: 103,
          title: `Tặng 5 lượt mua hồ sơ ứng viên từ kho hồ sơ sẵn có`
        }
      ]
    },
    {
      title: 'Xác thực cấp 3',
      items: [
        {
          id: 201,
          title: `Tất cả các quyền lợi của cấp 2`,
          isTextBold: true
        },
        {
          id: 202,
          title: `Hiển thị Logo công ty tại trang chủ`
        },
        {
          id: 203,
          title: `Tặng tới 30 lượt mua hồ sơ ứng viên từ kho hồ sơ sẵn có`
        }
      ]
    }
  ]
};
const DescriptionLogo = `${Resources.images.staticUrl}/images/manage-organization/organization-onboard.png`;

const OnboardView = ({ handleNextStep }) => {
  return (
    <WrapperOnboard>
      <LeftDescription>
        <span className="description">{OnboardData.title}</span>

        {OnboardData.items.map((item, index) => (
          <div key={index} className="item">
            <h3 className="sub-title">{item.title}</h3>

            {item.items.map(sub => (
              <div
                key={sub.id}
                className={`description ${sub?.isTextBold && 'bold'}`}
              >
                <span className="icon"></span>
                {sub.title}
              </div>
            ))}
          </div>
        ))}

        <WrapperButton>
          <Button onClick={handleNextStep} variant={ButtonVariant.solidDarker}>
            Bắt đầu ngay
          </Button>
        </WrapperButton>
      </LeftDescription>

      <ImageDescription>
        <Image
          src={DescriptionLogo}
          width={400}
          height={400}
          alt="organization-onboard"
        />
      </ImageDescription>
    </WrapperOnboard>
  );
};

export default OnboardView;
