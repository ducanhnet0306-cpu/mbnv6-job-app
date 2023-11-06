import { Button, ButtonVariant } from '@/components/common/form';
import { ModalFooter } from '@/components/common/jobseeker/view-profile/style';
import { IconActive } from '@/components/job-apply/sub-modal/option-recruit';
import { ModalHeader } from '@/components/listing/filter/modals/style';
import { device } from '@/styles/break-points';
import React, { useState } from 'react';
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
  margin-bottom: ${props => (props.isMarginBottom ? '0' : '30px')};
  margin-top: 8px;
  margin-right: 4px;

  ${device.up.lg`
    height: calc(540px - 63px);
  `}

  ${device.down.md`
    height: 60vh;
  `}
`;

const OptionsWrapper = styled.ul`
  list-style: none;
  height: calc(70vh - 206px);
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

const ListItemWrapper = styled.div`
  position: relative;
  width: 100%;
  border-bottom: 1px solid var(--cement-lighter);
  padding: 16px;
  cursor: pointer;
  padding-right: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  ${device.down.lg`
      font-size: 14px;
    `}
  &:last-child {
    border-bottom: none;
  }
  .active {
    color: #084ab9;
  }
`;

const ListItem = styled.div`
  color: var(--cement-darkest);
  font-size: 14px;
  line-height: 22px;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;

  position: relative;
`;

const ModalFilterCheckboxType = props => {
  const { item, setActive, params, setParams, candidateFilterConfig } = props;

  const [newValues, setNewValues] = useState(params.status_ids);

  const onCloseModal = () => {
    setActive(false);
  };

  const getOption = itemCandidate => {
    let newStatus = [...newValues];

    if (newStatus.includes(itemCandidate.id)) {
      setNewValues(newStatus.filter(i => i !== itemCandidate.id));
    } else {
      setNewValues([...newStatus, itemCandidate.id]);
    }
  };

  const onApply = () => {
    setParams({ ...params, status_ids: newValues, page: 1 });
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

            {candidateFilterConfig[item.type]?.length > 0 ? (
              <>
                <OptionsContent
                  className="mb-scroll-y"
                  isMarginBottom={item.type == 'status_id'}
                >
                  <OptionsWrapper>
                    {candidateFilterConfig[item.type].map(
                      (itemCandidate, index) => {
                        return (
                          <ListItemWrapper
                            key={index}
                            onClick={() => getOption(itemCandidate)}
                          >
                            <ListItem
                              className={
                                newValues.includes(itemCandidate.id) && 'active'
                              }
                            >
                              {itemCandidate.name}
                            </ListItem>

                            <IconActive
                              isActive={newValues.includes(itemCandidate.id)}
                            />
                          </ListItemWrapper>
                        );
                      }
                    )}
                  </OptionsWrapper>
                </OptionsContent>
              </>
            ) : (
              <EmptyWrapper>
                <img src="/images/error.png" alt="" />
                <p>Bạn chưa có {item.label.toLowerCase()} nào</p>
              </EmptyWrapper>
            )}

            <ModalFooter>
              <Button
                onClick={onApply}
                type="button"
                variant={ButtonVariant.solidBlue}
              >
                Áp dụng
              </Button>
            </ModalFooter>
          </SubModalContent>
        </SubModalDialog>
      </SubModalWrapper>
    </>
  );
};

export default ModalFilterCheckboxType;
