import { ModalHeader } from '@/components/listing/filter/modals/style';
import { device } from '@/styles/break-points';
import React from 'react';
import styled from 'styled-components';

const SubModalBackDrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9002;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  visibility: visible;
  opacity: 0.3;
  -webkit-animation: fadeIn 1s;
  animation: fadeIn 1s;
`;

const SubModalWrapper = styled.div`
  position: fixed;
  left: 0;
  z-index: 9002;
  visibility: visible;
  opacity: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  outline: 0;
  ${props => {
    if (props.isSearch) {
      return device.down.lg(`top: 50px;`);
    }
    return device.down.lg(`top: 30%;`);
  }}
  ${device.up.lg`
    top: 0;
  `}
`;

const SubModalDialog = styled.div`
  position: relative;
  width: auto;
  display: flex;
  align-items: center;
  ${device.up.lg`
    margin: 20px auto;
    min-height: calc(100% - 60px);
    max-width: 572px;
  `}
  ${device.down.lg`
    width: 100%;
  `}
`;

const SubModalContent = styled.div`
  width: 522px;
  background-color: var(--state-white);
  position: relative;
  border-radius: 16px;
  ${device.down.lg`
    width: 100%;
  `}
  ${device.up.lg`
    margin: 0px auto;
  `}
`;

const OptionsContent = styled.div`
  background-color: var(--state-white);
  border-radius: 0 0 16px 16px;
  margin-bottom: 30px;
  margin-top: 8px;
  margin-right: 4px;

  ${device.up.lg`
    height: calc(540px - 63px);
  `}

  ${device.down.md`
    height: 80vh;
  `}
`;

const OptionsWrapper = styled.ul`
  list-style: none;
  height: calc(70vh - 206px);
  ${device.down.lg`
    height: calc(100vh - 100px);
  `}
  li {
    position: relative;
    width: 100%;
    border-bottom: 1px solid var(--cement-lighter);
    padding: 16px;
    color: var(--cement-darkest);
    font-size: 14px;
    cursor: pointer;
    font-style: normal;
    font-weight: 400;
    line-height: 21px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    padding-right: 16px;
    ${device.down.lg`
      font-size: 14px;
    `}
    &:last-child {
      border-bottom: none;
    }
    &.active {
      color: #084ab9;
      &:before {
        content: url('/icons/tick-blue.svg');
        transform: scale(1);
        right: 0;
        position: absolute;
        padding-right: 16px;
      }
    }
  }
`;

const EmptyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: calc(70vh - 206px);
  ${device.down.lg`
    height: calc(100vh - 100px);
  `}
  img {
    width: 168px;
    ${device.up.lg`
      margin-top: 60px;
    `}
  }
  p {
    font-size: 15px;
    font-weight: 400;
    line-height: 23px;
  }
`;

const ModalFilterType = props => {
  const { item, setActive, params, setParams, candidateFilterConfig } = props;

  const onCloseModal = () => {
    setActive(false);
  };

  const getOption = id => {
    let temp = { ...params };
    temp[item.code] = id;
    temp.page = 1;
    setParams(temp);
    setActive(false);
  };

  return (
    <>
      <SubModalBackDrop />
      <SubModalWrapper>
        <SubModalDialog>
          <SubModalContent>
            <ModalHeader
              label={item.label}
              onClose={onCloseModal}
              isAll={true}
            />

            <OptionsContent className="mb-scroll-y">
              {candidateFilterConfig[item.type]?.length > 0 ? (
                <>
                  <OptionsWrapper>
                    <li
                      onClick={() => getOption(0)}
                      className={params[item.code] == 0 && 'active'}
                    >
                      Tất cả {item.label.toLowerCase()}
                    </li>

                    {candidateFilterConfig[item.type].map(
                      (itemCandidate, index) => {
                        return (
                          <li
                            key={index}
                            className={
                              params[item.code] == itemCandidate.id && 'active'
                            }
                            onClick={() => getOption(itemCandidate.id)}
                          >
                            {item.type == 'classified' &&
                              `${itemCandidate.id} - `}
                            {itemCandidate.name}
                          </li>
                        );
                      }
                    )}
                  </OptionsWrapper>
                </>
              ) : (
                <EmptyWrapper>
                  <img src="/images/error.png" alt="" />
                  <p>Bạn chưa có {item.label.toLowerCase()} nào</p>
                </EmptyWrapper>
              )}
            </OptionsContent>
          </SubModalContent>
        </SubModalDialog>
      </SubModalWrapper>
    </>
  );
};

export default ModalFilterType;
