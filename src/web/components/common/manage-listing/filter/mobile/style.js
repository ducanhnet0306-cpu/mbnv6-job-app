import styled from 'styled-components';

export const ManageListingFilterContainerMobile = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 12px;
  background-color: #fff;
`;

export const FilterTabsMobile = styled.div`
  width: 100%;
  overflow: hidden;

  .slick-arrow {
    width: 32px !important;
    height: 32px !important;
  }

  .slick-track {
    display: flex !important;
    gap: 8px;

    &::before,
    &::after {
      display: none;
    }
  }

  .slick-next {
    right: -16px;
  }

  .slick-prev {
    left: -16px;
  }
`;
