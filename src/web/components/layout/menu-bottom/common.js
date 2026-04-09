import { useAppContext } from '@/context';
import { Resources } from '@/resources';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import styled, { css } from 'styled-components';

const ICON_URL = '/images/menus/icon-bgr.png';

const Wrapper = styled.div`
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 80px;
  background: #fff;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0px -2px 8px rgb(130 130 130 / 16%);
`;

const Item = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

const Icon = styled.div`
  width: 24px;
  height: 24px;
  background-image: url(${ICON_URL});
  background-repeat: no-repeat;

  ${({ $active, $pos, $activePos }) => {
    const pos = $active ? $activePos : $pos;
    return css`
      background-position: -${pos.x}px -${pos.y}px;
    `;
  }}
`;

const Label = styled.span`
  font-size: 12px;
  margin-top: 4px;
  color: ${({ $active }) => ($active ? '#084AB9' : '#717171')};
`;

const SpecialWrapper = styled.div`
  position: relative;
  top: -16px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const SpecialButton = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 24px;
  cursor: pointer;
  background-image: url(${ICON_URL});
  background-repeat: no-repeat;

  &::after {
    content: '';
    position: absolute;
    top: 3px; /* chỉ nằm phía dưới */
    left: 50%;
    transform: translateX(-50%);
    width: 70%;
    height: 20px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.2);
    filter: blur(8px);
    z-index: -1;
  }

  ${({ $active, $pos, $activePos }) => {
    const pos = $active ? $activePos : $pos;
    return css`
      background-position: -${pos.x}px -${pos.y}px;
    `;
  }}
`;

const MenuMobileCommon = ({ data, setOpenLogin, setReturnUrl }) => {
  const router = useRouter();
  const pathname = usePathname();
  const {
    state: {
      user: { authorized }
    }
  } = useAppContext();

  const handleClick = item => {
    const chatUrl = Resources.pages.chat({ user_id: 0, classified_id: 0 });

    if (item.is_auth && !authorized) {
      setOpenLogin(true);
      setReturnUrl(item.code === 'chat' ? chatUrl : item.url);
    } else {
      if (item.code === 'chat') {
        window.open(chatUrl);
        return;
      }

      if (item.url && pathname !== item.url) {
        router.push(item.url);
      }
    }
  };

  return (
    <Wrapper>
      {data.map(item => {
        const isActive = pathname === item.url;

        if (item.is_special) {
          return (
            <SpecialWrapper key={item.id} onClick={() => handleClick(item)}>
              <SpecialButton
                $active={isActive}
                $pos={item.icon_pos}
                $activePos={item.icon_active_pos}
              />

              <Label>{item.name}</Label>
            </SpecialWrapper>
          );
        }

        return (
          <Item key={item.id} onClick={() => handleClick(item)}>
            <Icon
              $active={isActive}
              $pos={item.icon_pos}
              $activePos={item.icon_active_pos}
            />
            <Label $active={isActive}>{item.name}</Label>
          </Item>
        );
      })}
    </Wrapper>
  );
};

export default MenuMobileCommon;
