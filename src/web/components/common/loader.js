import styled from 'styled-components';

const PageLoadingWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9002;
  width: 100vw;
  height: 100vh;
  background-color: #0000004f;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const PageLoader = () => {
  return (
    <PageLoadingWrapper>
      <div className="block-spinner"></div>
    </PageLoadingWrapper>
  );
};
