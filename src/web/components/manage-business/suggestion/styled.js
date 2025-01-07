import { Resources } from '@/resources';
import styled from 'styled-components';

export const WrapperSuggest = styled.div`
  display: flex;
  flex-direction: column;
  padding: 12px 16px;
  gap: 4px;
  background-color: #fffced;
  border: 1px solid #ffe880;
  border-radius: 8px;
`;

const IconSuggest = `${Resources.images.staticUrl}/images/manage-organization/suggest-icon.svg`;
export const Caption = styled.div`
  display: flex;
  flex-direction: row;
  gap: 4px;
  position: relative;
  .icon {
    width: 24px;
    height: 24px;
    background: url(${IconSuggest}) no-repeat center;
    position: relative;
    top: -3px;
  }
  h4 {
    font-size: 13px;
    line-height: 20px;
    font-weight: 700;
    color: #078959;
  }
`;
export const SuggestItem = styled.ul`
  padding-left: 24px;
  li {
    font-size: 13px;
    line-height: 20px;
    font-weight: 400;
    list-style: inside;
    list-style-position: outside;
  }
  a {
    color: var(--default);
    font-size: 13px;
    line-height: 20px;
    font-weight: 400;
    text-decoration: underline;
  }
`;

export const ViewMore = styled.div`
  a {
    color: var(--default);
    font-size: 13px;
    line-height: 20px;
    font-weight: 400;
    text-decoration: underline;
  }
`;

// Error content
export const WrapperError = styled.div`
  display: flex;
  flex-direction: column;
  padding: 12px;
  gap: 8px;
  background-color: #ffe9e9;
  border: 1px solid transparent;
  border-radius: 16px;
`;

const IconError = `${Resources.images.staticUrl}/images/manage-organization/error-icon.svg`;
export const CaptionError = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 4px;
  position: relative;
  align-items: center;
  .left-content {
    display: flex;
    flex-direction: row;
    gap: 8px;
    .icon {
      width: 24px;
      height: 24px;
      background: url(${IconError}) no-repeat center;
      position: relative;
      top: -3px;
    }
    h4 {
      font-size: 15px;
      line-height: 20px;
      font-weight: 700;
    }
  }
  .button-close {
    cursor: pointer;
    height: 24px;
  }
`;

export const ErrorItem = styled.ul`
  padding-left: 24px;
  li {
    font-size: 13px;
    line-height: 20px;
    font-weight: 400;
    list-style: inside;
    list-style-position: outside;
  }
`;
