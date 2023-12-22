import styled from 'styled-components';

export const ManageListingClassifiedWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  justify-content: center;
  align-items: center;
  background-color: #ffff;
  min-height: 671px;

  .title-wrapper {
    display: flex;
    flex-direction: column;
    gap: 4px;
    justify-content: center;
    align-items: center;
  }

  .title {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;
  }

  .sub-title {
    font-size: 16px;
    line-height: 24px;
  }

  .button-classified {
    width: 246px;
    background-color: #084ab9;
    padding: 8px 16px;
    border-radius: 8px;
    cursor: pointer;

    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: #ffff;
  }
`;
