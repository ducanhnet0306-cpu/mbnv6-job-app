import Image from 'next/image';
import React from 'react';
import styled from 'styled-components';

const AlertPopupWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: 16px;
  max-width: 540px;
  background-color: ${props => props.bgColor};
  outline: 1px solid ${props => props.borderColor};
`;

const AlertPopupTitleWrapper = styled.div`
  display: flex;
  gap: 16px;
  justify-content: space-between;
  align-items: center;
`;

const AlertPopupTitle = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  > span {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
  }
`;

const AlertPopupContent = styled.div`
  font-size: 13px;
  line-height: 19.5px;
`;

const AlertPopup = ({
  title,
  content,
  icon,
  onClose,
  bgColor,
  borderColor
}) => {
  return (
    <AlertPopupWrapper bgColor={bgColor} borderColor={borderColor}>
      <AlertPopupTitleWrapper>
        <AlertPopupTitle>
          <Image src={icon} width={24} height={24} alt="" />
          <span>{title}</span>
        </AlertPopupTitle>

        <Image
          src="/icons/24/x-button.svg"
          width={24}
          height={24}
          alt=""
          onClick={onClose}
          style={{ cursor: 'pointer' }}
        />
      </AlertPopupTitleWrapper>
      <AlertPopupContent>
        <div dangerouslySetInnerHTML={{ __html: content }}></div>
      </AlertPopupContent>
    </AlertPopupWrapper>
  );
};

export default AlertPopup;
