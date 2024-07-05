import React, { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import LoadingApplyAI from '../loading';

const WrapperDescription = styled.div`
  display: flex;
  flex-direction: column;
  height: auto;
  align-items: flex-start;
  width: 100%;
  position: relative;
  background-color: #fff2e8;
  padding: 12px 8px 12px 8px;
  border-radius: 8px;

  .top {
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }

  .edit-info {
    text-decoration: underline;
    cursor: pointer;
    color: #084ab9;
    font-size: 12px;
    font-weight: 400;
  }

  &::before {
    content: ' ';
    top: -17px;
    width: 12px;
    height: 15px;
    background-color: #fff2e8;
    border: solid transparent;
    position: absolute;
    clip-path: polygon(50% 0, 100% 100%, 0 100%);
  }
`;

const ContentDescription = styled.div`
  color: #000000;
  display: flex;
  flex-direction: row;
  gap: 2px;

  .logo {
    height: 20px;
    width: 20px;
    background-image: url('/images/ai-apply-logo.png');
    background-repeat: no-repeat;
  }
  h3 {
    font-size: 14px;
    font-weight: 700;
    padding-left: 8px;
  }
  .logo-ideal {
    height: 20px;
    width: 20px;
    background-image: url('/images/ai-ideal.svg');
    background-repeat: no-repeat;
  }
`;

const WrapperContent = styled.span`
  width: 100%;
  display: flex;
  padding: 0px 5px;
  img {
    width: 20px;
    height: 20px;
  }
  .content {
    font-size: 13px;
    font-weight: 400;
    text-align: justify;
    white-space: break-spaces;
    display: block;
    text-overflow: '';
    overflow: ${props => (props.expand ? 'initial' : 'hidden')};
    max-height: ${props => (props.expand ? 'auto' : '120px')};
    .quote {
      padding-right: 3px;
    }
  }
`;

const Expand = styled.div`
  width: 100%;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  .wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    gap: 8px;
    .title {
      font-size: 12px;
      font-weight: 700;
    }
  }
`;
const ContentAI = ({ loading, contentAI, applyDataAI }) => {
  const [expand, setExpand] = useState(false);
  const handleExpand = () => setExpand(!expand);

  useEffect(() => {
    if (loading) {
      setExpand(false);
    }
  }, [loading]);

  return (
    <>
      {(loading || contentAI) && (
        <WrapperDescription>
          <div className="top">
            <ContentDescription>
              <span className="logo"></span>
              <h3>Trợ lý AI gợi ý</h3>
              <span className="logo-ideal"></span>
            </ContentDescription>
            {contentAI && (
              <span
                className="edit-info"
                onClick={() => applyDataAI(contentAI)}
              >
                Dùng nội dung này
              </span>
            )}
          </div>

          {loading ? (
            <LoadingApplyAI />
          ) : (
            <>
              {contentAI && (
                <>
                  <WrapperContent expand={expand ? 'expand' : ''}>
                    <span className="content">
                      <img
                        alt=""
                        src="/images/ai-quote-left.svg"
                        className="quote"
                      />
                      {contentAI}
                    </span>
                  </WrapperContent>

                  <Expand expand={expand ? 'expand' : ''}>
                    <span className="wrapper" onClick={handleExpand}>
                      {expand ? (
                        <>
                          <span className="title">Thu gọn</span>
                          <img
                            alt=""
                            src={'/images/ai-expand-down.svg'}
                            className="expand-logo"
                          />
                        </>
                      ) : (
                        <>
                          <span className="title">Mở rộng</span>
                          <img
                            alt=""
                            src={'/images/ai-expand-up.svg'}
                            className="expand-logo"
                          />
                        </>
                      )}
                    </span>
                  </Expand>
                </>
              )}
            </>
          )}
        </WrapperDescription>
      )}
    </>
  );
};

export { ContentAI };
