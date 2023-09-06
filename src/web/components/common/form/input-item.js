import { Input, InputItemWrapper } from './style';

export const InputItem = props => {
  const { data, recordFilterTotal, setRecordFilterTotal, item } = props;

  /** Function */
  const handleClick = child => {
    let recordFilterTemp = { ...recordFilterTotal };
    recordFilterTemp[item.field] = child.id;
    setRecordFilterTotal(recordFilterTemp);
  };

  return (
    <>
      <InputItemWrapper>
        {data.map(child => (
          <Input
            key={child.id}
            item={child}
            handleClick={() => handleClick(child)}
            active={recordFilterTotal[item.field] == child.id ? true : false}
          />
        ))}
      </InputItemWrapper>
    </>
  );
};
