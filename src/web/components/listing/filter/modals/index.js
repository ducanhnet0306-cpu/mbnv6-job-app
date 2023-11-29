import {
  ModalAll,
  ModalGroup,
  ModalList,
  ModalListGroup,
  ModalSlider
} from './modal-type';

export const FilterModal = props => {
  const {
    input,
    setInput,
    inputSub,
    setActive,
    isActiveSubModal,
    setActiveSubModal,
    filterConfig,
    resultsFilter,
    recordFilter,
    setRecordFilter,
    item,
    apiCodeGetData,
    options,
    citiesConfig,
    listName,
    setListName
  } = props;

  return (
    <>
      {
        {
          all: (
            <ModalAll
              setInput={setInput}
              setActive={setActive}
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
              setRecordFilter={setRecordFilter}
              inputSub={inputSub}
              isActiveSubModal={isActiveSubModal}
              options={options}
              apiCodeGetData={apiCodeGetData}
              resultsFilter={resultsFilter}
            />
          ),
          list: (
            <ModalList
              setInput={setInput}
              input={input}
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
              setRecordFilter={setRecordFilter}
              item={item}
              options={options}
              apiCodeGetData={apiCodeGetData}
            />
          ),
          group: (
            <ModalGroup
              setInput={setInput}
              setActive={setActive}
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
              setRecordFilter={setRecordFilter}
              item={item}
              options={options}
              apiCodeGetData={apiCodeGetData}
              citiesConfig={citiesConfig}
              resultsFilter={resultsFilter}
            />
          ),
          list_group: (
            <ModalListGroup
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
              setRecordFilter={setRecordFilter}
              options={options}
              item={item}
              citiesConfig={citiesConfig}
              apiCodeGetData={apiCodeGetData}
              listName={listName}
              setListName={setListName}
            />
          ),
          slider: (
            <ModalSlider
              isActiveSubModal={isActiveSubModal}
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
              setRecordFilter={setRecordFilter}
              item={item}
            />
          )
        }[input]
      }
    </>
  );
};
