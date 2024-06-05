import { useAppContext } from '@/context';
import React from 'react';
import {
  ContentWrapper,
  Flex,
  WarningContainer,
  WarningWrapper,
  WrapperMobile
} from './style';
import { Container } from '../common';

const Warning = ({ item, isDetail = false }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <Container>
      <Flex>
        <WarningContainer isDetail={isDetail}>
          {!isMobile ? (
            <WarningWrapper>
              <img src={item.image} alt="" width={80} height={80} />

              <ContentWrapper>
                <div dangerouslySetInnerHTML={{ __html: item.title }} />
                <div dangerouslySetInnerHTML={{ __html: item.content }} />
                <div dangerouslySetInnerHTML={{ __html: item.info }} />
              </ContentWrapper>
            </WarningWrapper>
          ) : (
            <WarningWrapper>
              <WrapperMobile>
                <img src={item.image} alt="" width={80} height={80} />

                <div dangerouslySetInnerHTML={{ __html: item.title }} />
              </WrapperMobile>

              <ContentWrapper>
                <div dangerouslySetInnerHTML={{ __html: item.content }} />
                <div dangerouslySetInnerHTML={{ __html: item.info }} />
              </ContentWrapper>
            </WarningWrapper>
          )}
        </WarningContainer>

        {!isMobile && isDetail && <div style={{ width: '368px' }}></div>}
      </Flex>
    </Container>
  );
};

export default Warning;
