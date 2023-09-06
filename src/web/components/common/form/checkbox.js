import { CheckboxItem } from './style';

export const Checkbox = props => {
  const { child, className, onClick } = props;
  return (
    <>
      <CheckboxItem key={child.id} onClick={onClick} className={className}>
        <span>{child.name}</span>
      </CheckboxItem>
    </>
  );
};
