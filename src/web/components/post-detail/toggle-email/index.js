import { Switch } from '@/components/common/form';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import Image from 'next/image';
import styled from 'styled-components';

const ToggleEmailWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  border-radius: 8px;
  border: 1px solid #e5c0a0;
  background: #fcf5ef;
  padding: 12px 16px;

  ${device.down.lg`
    margin: 0 12px;
  `}
`;

const EmailTitleWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  > span {
    color: #000;
    font-size: 15px;
    font-weight: 600;
    line-height: 22px;
  }
`;

const ToggleEmail = ({ setToggle, active, setActive }) => {
  const {
    state: {
      user: { self }
    }
  } = useAppContext();

  const handleToggle = () => {
    if (active) {
      setActive(false);
    } else {
      setToggle(true);
      dataLayer.push({
        event: 'email_collect',
        user_id: self?.id ?? 0,
        page_category_lv1: 'Danh sách tin',
        page_category_lv2: 'Chi tiết tin',
        page_category_lv3: null,
        page_platform: 'Web',
        page_type: 'Item',
        entry_point: 'post_detail'
      });
    }
  };
  return (
    <ToggleEmailWrapper>
      <EmailTitleWrapper>
        <Image
          src="/icons/jingle-bell.gif"
          width={33}
          height={32}
          alt=""
          unoptimized
          priority
        />
        <span>Nhận email tin mới</span>
      </EmailTitleWrapper>

      <Switch
        checked={active}
        isSmall
        onChange={handleToggle}
        isAutoApply={true}
      />
    </ToggleEmailWrapper>
  );
};

export default ToggleEmail;
