import { InputPlaceholder } from '@/components/listing/filter/modals/style';
import { device } from '@/styles/break-points';
import styled from 'styled-components';
import { candidatesFilter } from '../../data';
import { BlockDetail } from '@/components/job-apply/info';
import { Fragment, useEffect } from 'react';
import { InputSelect } from '@/components/common/form';
import { InputItem } from '@/components/common/recruit';
import { InputRender } from '@/components/common/recruit/input-render';
import { SortFilterCandidate } from '../../style';

const fieldRenderBox = ['job_types', 'job_contract_type', 'changed_at'];
const fieldRenderItem = [
  'education',
  'experience',
  'gender',
  'is_ready',
  'is_satisfied'
];

const ModalInputWrapper = styled.div`
  padding: 16px 16px;
  position: relative;
  margin-right: 5px;
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ModalFilter = props => {
  const {
    setIsActive,
    jobConfig,
    setParams,
    params,
    handleSubmit,
    setValue,
    getValues,
    register,
    control,
    clearErrors,
    reset,
    setActiveOption,
    setItemActive,
    sortAll
  } = props;

  //** Effects */
  useEffect(() => {
    if (params) {
      reset(params);
    }
  }, []);

  //** Functions */
  const onSubmit = data => {
    setParams({ ...params, ...data });
    setIsActive(false);
  };

  const openOptions = item => {
    setItemActive(item);
    setActiveOption(true);
  };

  const listAll = candidatesFilter.map(ele => {
    if (fieldRenderBox.includes(ele.name)) {
      return (
        <BlockDetail key={ele.id}>
          <InputRender
            item={ele}
            setValue={setValue}
            getValues={getValues}
            register={register}
            jobConfig={jobConfig}
            control={control}
            openOptions={openOptions}
          />
        </BlockDetail>
      );
    }

    if (fieldRenderItem.includes(ele.name)) {
      return (
        <Fragment key={ele.id}>
          <InputItem
            item={ele}
            setValue={setValue}
            register={register}
            getValues={getValues}
            jobConfig={jobConfig}
            control={control}
          />
        </Fragment>
      );
    }
  });

  return (
    <>
      <ModalInputWrapper>
        <form
          onSubmit={handleSubmit(onSubmit)}
          autoComplete="off"
          id="candidate-form"
        >
          <Stack>
            {listAll}

            {/* <SortFilterCandidate
              flexDirection="column"
              sortAll={sortAll}
              params={params}
              setParams={setParams}
            /> */}
          </Stack>
        </form>
      </ModalInputWrapper>
    </>
  );
};

const LocationWrapper = styled.div`
  ${device.down.md`
    height: 60vh;
  `}

  h3 {
    font-size: 15px;
    line-height: 22.5px;
    font-weight: 700;
  }
`;

const LocationItem = styled.div`
  height: 100%;
`;

const InputWrapper = styled.div`
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 4px;
  outline: none;
  background-color: ${props => (props.isDisable ? '#f4f3f6' : '#ffffff')};
  border: 1px solid var(--cement-light);
  border-radius: 4px;
  transition: all 0.1s;
  height: 51px;
  position: relative;
  cursor: ${props => props.isDisable && 'not-allowed'};
`;

export const ModalLocationFilter = props => {
  const {
    setIsActive,
    setParams,
    params,
    setValueInputLocation,
    handleSubmit,
    inputCity,
    inputDistrict,
    setIsOpenCitiesModal,
    setIsOpenDistrictsModal
  } = props;

  console.log('params', params);

  //** Functions */
  const onSubmit = data => {
    console.log('data: ', data);
    setParams({ ...params, ...data });
    if (inputCity && inputDistrict) {
      setValueInputLocation(inputDistrict);
    } else {
      setValueInputLocation(inputCity);
    }

    setIsActive(false);
  };

  const openCitiesModal = () => {
    setIsOpenCitiesModal(true);
  };

  const openDistrictsModal = () => {
    setIsOpenDistrictsModal(true);
  };

  return (
    <>
      <ModalInputWrapper>
        <form
          onSubmit={handleSubmit(onSubmit)}
          autoComplete="off"
          id="candidate-location-form"
        >
          <LocationWrapper>
            <h3>Chọn địa điểm</h3>
            <LocationItem>
              <InputWrapper>
                <InputPlaceholder isShow={inputCity != ''}>
                  Tỉnh / thành <span>*</span>
                </InputPlaceholder>

                <InputSelect value={inputCity} handleClick={openCitiesModal} />
              </InputWrapper>

              <InputWrapper isDisable={inputCity != '' ? false : true}>
                <InputPlaceholder
                  isShow={inputDistrict != ''}
                  className={inputCity != '' ? '' : 'disable'}
                >
                  Quận / huyện <span>*</span>
                </InputPlaceholder>

                <InputSelect
                  value={inputDistrict}
                  isDisable={inputCity != '' ? false : true}
                  handleClick={openDistrictsModal}
                />
              </InputWrapper>
            </LocationItem>
          </LocationWrapper>
        </form>
      </ModalInputWrapper>
    </>
  );
};
