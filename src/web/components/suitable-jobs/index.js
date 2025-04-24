import React, { useCallback, useEffect, useState } from 'react';
import Meta from 'components/common/seo/meta';
import styled, { css } from 'styled-components';
import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import { Container } from '../common';
import { JOBDATA } from './data';
import { Button, ButtonVariant } from '@/components/common/form';
import { CardItem } from '../card/item';
import { useAppContext } from '@/context';
import { CardItemMobile } from '../card/item-mobile';

const ImgSrc = `${Resources.images.staticUrl}/images/suitable-jobs/`;
const activeColor = '#23A95D';

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  background: linear-gradient(180deg, #ecf6fe 0%, #ffede7 100%);
  flex: 1;
  flex-direction: column;
  position: relative;
`;

const HiddenMobile = css`
  ${device.down.lg`
  display: none;
  `}
`;

const TopLogo = styled.div`
  height: 267px;
  display: flex;
  position: relative;

  .slogan-logo {
    width: 100%;
    background: url(${ImgSrc}slogan-top.webp) center center no-repeat;

    ${device.down.lg(
      `background: url(${ImgSrc}slogan-mobile.webp) -110.785px -27.805px / 122.436% 135.613% no-repeat;`
    )}
    ${device.down.md(
      `background: url(${ImgSrc}slogan-mobile.webp) center center no-repeat;background-size: cover;`
    )}
  }
  ${device.down.lg`
    height: 198px;
  `}
  .blur {
    position: absolute;
    width: 100%;
    height: 69px;
    background: linear-gradient(180deg, #ffffff00 0%, #ecf6fe 100%);
    bottom: 0px;
  }
`;

const Main = styled.main`
  width: 100%;
  display: grid;
  grid-template-columns: auto minmax(auto, 700px) auto;
  justify-content: center;
  ${device.down.lg`
    grid-template-columns: 1fr;
  `}
`;

const LeftImag = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  height: 420px;
  ${HiddenMobile}
`;

const RightImg = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  height: 477px;
  width: 316px;
  top: -69px;
  ${HiddenMobile}
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  gap: 16px;
  border-radius: 16px;
  background-color: var(--state-white);
  margin-bottom: 32px;
  ${device.down.lg`
    border-radius: 16px 16px 0 0 ;
  `}

  .bottom {
    margin-top: 24px;
  }
`;

const Description = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  ${device.down.lg`
     flex-direction: column;
     gap: 24px;
  `}
  .left {
    display: flex;
    flex-direction: row;
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
    align-items: center;
    gap: 16px;
    ${device.down.lg`
      gap: 4px;
      font-size: 18px;
      line-height: 27px;
      align-items: center;
   `}
    &::before {
      content: ' ';
      background: url(${ImgSrc}jobs-logo.webp) center center no-repeat;
      width: 48px;
      height: 48px;
      background-size: contain;

      ${device.down.lg`
        width: 24px;
        height: 24px;
      `}
    }
  }
`;

const CheckBox = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;

  .label {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
  }
  ${device.down.lg`
    padding: 0px;
    flex-direction: row-reverse;
    justify-content: flex-end;
   `}
`;

const WrapperList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  gap: 16px;
  align-items: stretch;
`;

const WrapperButton = styled.div`
  width: 100%;
  position: sticky;
  z-index: 16;
  background: var(--state-white);
  box-shadow: 1px -1px 6px 0px rgba(0, 0, 1, 0.1);
  padding: 10px 4px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
  bottom: 0px;

  .wrapper {
    width: 640px;
    display: flex;
    flex-direction: row;
    gap: 24px;
    .button-cancel {
      background-color: var(--state-white);
    }
  }
`;
const WrapperCheckBox = styled.div`
  display: flex;
  position: absolute;
  z-index: 16;
  border-radius: 4px;
  background: none;
  top: 12px;
  right: 12px;
  cursor: pointer;
  span {
    width: 32px;
    height: 32px;
    border-radius: 4px;
    border: 1px solid #dadcdf;
    &.checked {
      background: url(${ImgSrc}check-active.svg) center center no-repeat;
      background-color: #23a95d;
    }

    ${device.down.lg`
        width: 24px;
        height: 24px;
      `}
  }
`;

const WrapperItem = styled.div`
  display: flex;
  width: 100%;
  flex: 1;
  flex-direction: row;
  position: relative;
  .item-handle {
    width: 100%;
    .handle {
      width: calc(100% - 32px);
    }
  }
  .item-handle-mobile {
    width: 100%;
    .handle-mobile {
      width: calc(100% - 32px);
    }
  }
`;

const CheckAll = styled.div`
  width: 32px;
  height: 32px;
  z-index: 16;
  border-radius: 4px;
  border: 1px solid #dadcdf;
  cursor: pointer;
  &.checked-all {
    background: url(${ImgSrc}check-active.svg) center center no-repeat;
    background-color: #23a95d;
  }
  ${device.down.lg`
        width: 24px;
        height: 24px;
  `}
`;

const ListContent = styled.div`
  display: flex;
  flex-direction: column;
`;

const title = 'Gợi ý việc làm phù hợp';

const SuggestSuitableJobs = () => {
  const [jobsSuggest, setJobsSuggest] = useState(JOBDATA.items);
  const [similars, setSimilars] = useState(JOBDATA.similars);
  const [checkAll, setCheckAll] = useState(false);
  const [checkAllSimilar, setCheckAllSimilar] = useState(false);
  const hadSimilar = similars.length > 0;
  const [itemChecked, setItemChecked] = useState([]);

  useEffect(() => {
    if (jobsSuggest.every(i => i.is_apply == true)) {
      setCheckAll(true);
    }
  }, []);

  const {
    state: {
      user: { authorized, jobseeker, self },
      common: { isMobile }
    }
  } = useAppContext();

  const onClickCheckBoxItem = useCallback(item => {
    console.log('item >>>', item.id);

    const data = {
      user_id: self.self.id,
      recruiter_id: user_id,
      job_id: id
    };
    console.log('data >>', data);

    setItemChecked([]);
  }, []);

  const renderCheckBox = item => {
    return (
      <WrapperCheckBox onClick={() => onClickCheckBoxItem(item)}>
        <span className={item?.is_apply ? 'checked' : ''}></span>
      </WrapperCheckBox>
    );
  };

  return (
    <>
      <Meta title={title} />

      <Wrapper>
        <TopLogo>
          <span className="slogan-logo" />
          <span className="blur"></span>
        </TopLogo>

        <Main>
          <LeftImag>
            <img src={`${ImgSrc}logo-left.webp`} />
          </LeftImag>
          <ListContent>
            <MainContent hadSimilar={hadSimilar}>
              <Description>
                <div className="left">Top job gợi ý – Đãi ngộ chất!</div>
                <CheckBox>
                  <span className="label">Chọn tất cả</span>
                  <CheckAll className={checkAll ? 'checked-all' : ''} />
                </CheckBox>
              </Description>

              <WrapperList>
                {jobsSuggest.map(item => {
                  return (
                    <WrapperItem>
                      {isMobile ? (
                        <CardItemMobile
                          item={item}
                          className="item-handle-mobile"
                          isListing={false}
                        />
                      ) : (
                        <CardItem item={item} isListing={false} />
                      )}
                      {renderCheckBox(item)}
                    </WrapperItem>
                  );
                })}
              </WrapperList>
            </MainContent>

            <MainContent className="bottom">
              <Description>
                <div className="left">Công việc phù hợp khác</div>
                <CheckBox>
                  <span className="label">Chọn tất cả</span>
                  <CheckAll
                    className={checkAll ? 'checked-all' : ''}
                  ></CheckAll>
                </CheckBox>
              </Description>

              <WrapperList>
                {similars.map(item => {
                  return (
                    <WrapperItem>
                      {isMobile ? (
                        <CardItemMobile
                          item={item}
                          className="item-handle-mobile"
                          isListing={false}
                        />
                      ) : (
                        <CardItem item={item} isListing={false} />
                      )}
                      {renderCheckBox(item)}
                    </WrapperItem>
                  );
                })}
              </WrapperList>
            </MainContent>
          </ListContent>

          <RightImg>
            <img src={`${ImgSrc}logo-right.webp`} />
          </RightImg>
        </Main>

        <WrapperButton>
          <div className="wrapper">
            <Button
              className="button-cancel"
              variant={ButtonVariant.outlineGreen}
            >
              Bỏ chọn
            </Button>
            <Button variant={ButtonVariant.solidGreen}>Ứng tuyển ngay</Button>
          </div>
        </WrapperButton>
      </Wrapper>
    </>
  );
};

export default SuggestSuitableJobs;
