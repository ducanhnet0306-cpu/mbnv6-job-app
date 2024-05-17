const { default: styled } = require('styled-components');

export const OptionsContent = styled.div`
  background-color: var(--state-white);
  border-radius: 0 0 16px 16px;
  margin-bottom: 30px;
`;

export const OptionsWrapper = styled.ul`
  list-style: none;
  overflow-y: auto;
  padding-right: 8px;

  li {
    width: 100%;
    padding: 16px;
    color: var(--cement-darkest);
    font-size: 14px;
    cursor: pointer;
    line-height: 21px;
    &:last-child {
      border-bottom: none;
    }
    position: relative;
    &.active {
      color: #084ab9;
      &:before {
        content: url('/icons/tick-blue.svg');
        right: 0;
        position: absolute;
      }
    }
  }

  &::-webkit-scrollbar {
    width: 5px;
  }

  &::-webkit-scrollbar-track {
    background: #dadcdf;
    border-left: 2px solid white;
    border-right: 2px solid white;
  }

  &::-webkit-scrollbar-thumb {
    background: #b1b3b5;
    border-radius: 8px;
    background-clip: padding-box;
  }
`;

export const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  padding: 16px;
`;

export const Input = styled.input.attrs(props => ({
  type: 'text',
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 48px;
  outline: none;
  padding-left: 50px;
  background-color: #f7f7f7;
  border: 1px solid var(--cement-light);
  border-radius: 8px;
  font-size: 14px;
  color: var(--cement-dark);
  font-weight: normal;
  transition: all 0.1s;
  padding-right: 30px;
  margin-bottom: 10px;
  line-height: 21px;
`;

export const ButtonSearch = styled.button`
  background: url('/icons/search-icon.svg') no-repeat;
  width: 30px;
  height: 30px;
  position: absolute;
  top: 29px;
  left: 36px;
  cursor: pointer;
`;
