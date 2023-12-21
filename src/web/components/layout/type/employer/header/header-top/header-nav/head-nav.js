import { MenuWrapper, TopbarIcon } from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { commonServices, locationServices } from '@/services';
import ChatNotification from '@/components/common/notification/chat';
import { Button, ButtonVariant } from '@/components/common/form';
import { NotifyDropDown } from '@/components/common/notify-dropdown';

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const HeadNav = ({ menuConfig, config }) => {
  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();
  const router = useRouter();

  const [jobConfig, setJobConfig] = useState({});
  const [citiesConfig, setCitiesConfig] = useState({});

  //** Effects */
  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }

    if (Object.keys(citiesConfig).length == 0) {
      getCitiesConfig();
    }
  }, []);

  //** Functions */
  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      setJobConfig(resp.data);
    }
  };

  const getCitiesConfig = async () => {
    const resp = await locationServices.getCities();
    if (resp.success) {
      setCitiesConfig(resp.data);
    }
  };

  const chatHandler = () => {
    window.open(Resources.pages.chat({ user_id: 0, classified_id: 0 }));
  };

  const onSwitch = () => {
    if (authorized) {
      router.push(Resources.pages.candidates);
    } else {
      router.push('/promo');
    }
  };

  return (
    <MenuWrapper>
      {allowChat && (
        <>
          <RightTopbarIcon
            icon={
              <img
                src="/icons/message.svg"
                width="20px"
                height="20px"
                onClick={chatHandler}
              />
            }
          />
          <ChatNotification />
        </>
      )}

      <RightTopbarIcon
        icon={<img src="/icons/heart.svg" width="20px" height="20px" />}
      />

      <NotifyDropDown authorized={authorized} self={self} />

      <Button variant={ButtonVariant.solidBlue} onClick={onSwitch}>
        <span>Tìm việc làm</span>
        <img src="/icons/menus/switch.svg" width="20px" height="20px" />
      </Button>
    </MenuWrapper>
  );
};

export default HeadNav;
