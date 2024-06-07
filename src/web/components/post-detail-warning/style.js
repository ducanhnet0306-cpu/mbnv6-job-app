import styled from 'styled-components';

export const WarningContainer = styled.div`
  padding: 24px 16px;
  background-color: #fef8e9;
  border-radius: 8px;
  border: 1px solid #f4d596;
  display: flex;
  gap: 16px;
`;

export const WarningContent = styled.div`
  > div {
    white-space-collapse: preserve;

    * {
      font-family: Arial !important;
      font-size: 13px !important;
    }
    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      margin: 16px 0 10px 0;
      font-weight: bold;
      line-height: 1.42857;
    }
    h1,
    h2,
    h1 > *,
    h2 > * {
      font-size: 18px !important;
    }
    h3,
    h3 > * {
      font-size: 16px !important;
    }
    ul,
    ol {
      padding-left: 16px;
      margin-bottom: 16px;
    }
    p {
      margin: 0;
    }
    img {
      max-width: 100% !important;
      height: auto !important;
    }

    strong {
      font-weight: bold;
    }

    a {
      text-decoration: underline;
      color: #084ab9;
    }
  }
`;
