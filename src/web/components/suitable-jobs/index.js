import React from 'react';
import Meta from 'components/common/seo/meta';
import styled, { css } from 'styled-components';
import Image from 'next/image';
import { Resources } from '@/resources';
import { device } from '@/styles/break-points';

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  background: linear-gradient(180deg, #ecf6fe 0%, #ffede7 100%);
  flex-direction: column;
`;

const HiddenMobile = css`
  ${device.down.lg`
  display: none;
  `}
`;

const TopLogo = styled.div`
  width: 100%;
  height: 200px;
  display: flex;
  position: relative;
  ${device.down.lg`
    height: 198px;
  `}
`;

const Main = styled.main`
  width: 100%;
  display: grid;
  grid-template-columns: 332.643px minmax(700px, 700px) 316px;
  justify-content: space-between;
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
  ${HiddenMobile}
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  gap: 16px;
  border-radius: 16px;
  background-color: var(--state-white);
`;

const title = 'Gợi ý việc làm phù hợp';
const SuggestSuitableJobs = () => {
  return (
    <>
      <Meta title={title} />

      <Wrapper>
        <TopLogo>
          <Image
            src={`${Resources.images.staticUrl}/images/suitable-jobs/slogan-top.webp`}
            fill={true}
            alt=""
            priority
            className="slogan-desktop"
          />

          <Image
            src={`${Resources.images.staticUrl}/images/suitable-jobs/slogan-top.webp`}
            fill={true}
            alt=""
            priority
            className="slogan-mobile"
          />
        </TopLogo>

        <Main>
          <LeftImag>
            <Image
              src={`${Resources.images.staticUrl}/images/suitable-jobs/logo-left.webp`}
              fill={true}
              alt=""
              priority
              className="left-logo"
            />
          </LeftImag>
          <MainContent>
            <Description></Description>
          </MainContent>
          <RightImg>
            <Image
              src={`${Resources.images.staticUrl}/images/suitable-jobs/logo-right.webp`}
              fill={true}
              alt=""
              priority
              className="right-logo"
            />
          </RightImg>
        </Main>
      </Wrapper>
    </>
  );
};

export default SuggestSuitableJobs;
