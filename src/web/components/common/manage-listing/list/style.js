import { Resources } from '@/resources';
import { toastUnimplementFeature } from '@/utils/common';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { Constant } from '@/resources';

const StatusWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  span {
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: ${props => props.color};
  }
`;

const Circle = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${props => props.color};
`;

export const ClassifiedStatus = ({ item }) => {
  return (
    <StatusWrapper color={item.status_color}>
      <Circle color={item.status_color} />
      <span>{item.status_name}</span>
    </StatusWrapper>
  );
};

const InfoClassifiedDetail = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ClassifiedTitle = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
`;

const ClassifiedContent = styled.div`
  display: flex;
  gap: 16px;
`;

const ClassifiedSalaryAndLocation = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;

  span {
    font-size: 12px;
    line-height: 18px;
    color: #64646d;
  }
`;

const ClassifiedId = styled.div`
  font-size: 12px;
  line-height: 18px;
  color: #64646d;
`;

export const InfoClassified = ({ item }) => {
  return (
    <InfoClassifiedDetail>
      <ClassifiedTitle>{item.title}</ClassifiedTitle>
      <ClassifiedContent>
        <ClassifiedSalaryAndLocation>
          <img src="/icons/salary-icon.svg" alt="salary" />
          <span>{item.price_display ? item.price_display : 'Thỏa thuận'}</span>
        </ClassifiedSalaryAndLocation>
        <ClassifiedSalaryAndLocation>
          <img src="/icons/location-icon-fill.svg" alt="location" />
          <span>{item.location}</span>
        </ClassifiedSalaryAndLocation>
      </ClassifiedContent>
      <ClassifiedId>Mã tin: {item.id}</ClassifiedId>
    </InfoClassifiedDetail>
  );
};

const ButtonWrapper = styled.div`
  width: ${props => (props.code === 'buy' ? '140' : '108')}px;
  height: 40px;
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
  background: ${props =>
    props.code === 'buy'
      ? '#02296a'
      : props.code === 'refresh'
      ? '#DCF4FD'
      : '#ECEDEF'};
  border-radius: 8px;
  cursor: pointer;

  span {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: ${props =>
      props.code === 'buy'
        ? '#ffffff'
        : props.code === 'refresh'
        ? '#02296A'
        : '#000000'};
  }
`;

const ButtonsClassified = ({ item }) => {
  const handleClickButton = item => {
    if (item.code === 'hide') {
      // do action
    } else {
      toastUnimplementFeature();
    }
  };

  return (
    <ButtonWrapper code={item.code} onClick={() => handleClickButton(item)}>
      <img
        src={`/icons/icon-${item.code}.svg`}
        alt={item.code}
        width={20}
        height={20}
      />
      <span>{item.label}</span>
    </ButtonWrapper>
  );
};

export const renderButtonsClassified = (item, updatedDataTracking) => {
  if (item.commands) {
    const commands = item.commands.filter(i => i.inline);
    const buttons = commands.map(b => <ButtonsClassified item={b} />);

    return buttons;
  }
};

const MenuItemWrapper = styled.div`
  position: absolute;
  right: 0;
  bottom: 48px;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  box-shadow: 0px 1px 8px 0px #00000014;
  background: #ffffff;
  width: 215px;
`;

const MenuItem = styled.div`
  display: flex;
  gap: 8px;
  border-bottom: 1px solid #ecedef;
  padding: 10px 16px;
  transition: all 0.25s ease-in;

  span {
    font-size: 14px;
    line-height: 21px;
  }

  &:hover {
    background-color: #dcf4fd;
    border-radius: 8px;
  }
`;

const RenderExpand = ({ commands, setExpand, expand, classified }) => {
  const ref = useRef();
  const router = useRouter();

  useEffect(() => {
    if (expand) {
      ref.current.focus();
    }
  }, [expand]);

  const handleClickButton = item => {
    if (item.code === 'edit') {
      router.push(`${Resources.mbnPages.addPost}#id=${classified.id}`);
    } else if (item.code === 'hide') {
      // do action
    } else {
      toastUnimplementFeature();
    }
  };

  return (
    <MenuItemWrapper
      tabIndex={1}
      ref={ref}
      onFocus={() => {}}
      onBlur={() => setExpand(false)}
    >
      {commands.map(b => (
        <MenuItem onClick={() => handleClickButton(b)}>
          <img src={`/icons/icon-${b.code}.svg`} alt={b.code} />
          <span>{b.label}</span>
        </MenuItem>
      ))}
    </MenuItemWrapper>
  );
};

const ButtonExpand = styled.div`
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background-color: #ecedef;
  border-radius: 8px;
`;

const ButtonClassifiedExpand = ({ item, classified }) => {
  const [expand, setExpand] = useState(false);

  return (
    <ButtonExpand onClick={() => setExpand(true)}>
      <img src="/icons/3-dot.svg" alt="" />

      {expand && (
        <RenderExpand
          commands={item}
          setExpand={setExpand}
          expand={expand}
          classified={classified}
        />
      )}
    </ButtonExpand>
  );
};

export const renderButtonsPopupClassified = item => {
  if (item.commands) {
    const commands = item.commands.filter(i => i.popup);

    if (commands.length > 0) {
      return <ButtonClassifiedExpand item={commands} classified={item} />;
    }
  }
};

const ClassifiedBadgeWrapper = styled.div`
  position: absolute;
  right: 0;
  top: 0;
  padding: 4px 16px;
  border-radius: 0px 4px 0px 4px;

  background: ${props =>
    props.serviceId &&
    Constant.badgeServicesManager[props.serviceId]?.background};

  span {
    font-family: Arial;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #ffffff;
  }
`;

export const ClassifiedBadge = serviceId => {
  if (serviceId.serviceId > 0)
    return (
      <ClassifiedBadgeWrapper serviceId={serviceId.serviceId}>
        <span>{Constant.badgeServicesManager[serviceId.serviceId]?.label}</span>
      </ClassifiedBadgeWrapper>
    );

  return null;
};
