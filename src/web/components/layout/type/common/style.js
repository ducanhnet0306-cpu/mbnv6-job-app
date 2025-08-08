import { size } from '@/styles/break-points';
import styled, { css } from 'styled-components';

const mobileCss = css`
  margin-bottom: 74px;
`;
const mobileHeaderMainCss = css`
  padding-top: 57px;
`;
export const LayoutWrapper = styled.div`
  @media (max-width: ${size.lg}px) {
    ${props => (props.config.mobile.header.main ? mobileHeaderMainCss : null)}

    ${props =>
      props.config.mobile.header.mobile && !props.config.mobile.footer
        ? mobileCss
        : null}
  }
`;

const ButtonWrapper = styled.div`
  width: fit-content;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
  color: ${props =>
    props.color || 'var(--default)'}; // Thêm prop color với giá trị mặc định
  font-family: Arial;
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 40px;
  ${props => (props.isCampaign ? 'width: 185px;' : '')}
`;

export const UnderlineButton = ({ content, onClick, color, isCampaign }) => {
  return (
    <ButtonWrapper onClick={onClick} color={color} isCampaign={isCampaign}>
      {content}
    </ButtonWrapper>
  );
};
