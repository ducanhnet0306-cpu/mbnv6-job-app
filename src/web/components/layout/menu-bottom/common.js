import { useAppContext } from '@/context';
import { Resources } from '@/resources';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import styled from 'styled-components';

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
              <img src={`/icons/menus-bottom/${item.code}.svg`} alt="" />

              <Label>{item.name}</Label>
            </SpecialWrapper>
          );
        }

        return (
          <Item key={item.id} onClick={() => handleClick(item)}>
            {isActive ? (
              <img src={`/icons/menus-bottom/${item.code}_active.svg`} alt="" />
            ) : (
              <img src={`/icons/menus-bottom/${item.code}.svg`} alt="" />
            )}

            <Label $active={isActive}>{item.name}</Label>
          </Item>
        );
      })}
    </Wrapper>
  );
};

export default MenuMobileCommon;
