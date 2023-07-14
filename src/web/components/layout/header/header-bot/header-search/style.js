import { useEffect, useState } from "react";
import styled from "styled-components";
import { device } from "styles/break-points";
import { Resources } from "resources";
import { CommonIcon } from "components/common";

/* Styled Bất động sản */
const DropdownCategory = styled.div`
  position: absolute;
  left: 0;
  width: 168px;
  height: 100%;
  z-index: 101;

  ${device.down.lg`
    left: 0;
    width: 85px;
    height: 36px;
  `}
  ${(props) => (props.check ? `${device.down.lg`display: none`}` : null)};
`;

const DropdownCategoryButton = styled.button`
  width: 100%;
  height: 100%;
  border-radius: 24px 0px 0 24px;
  border: 1px solid var(--cement-light);
  background: white;
  color: var(--cement-darkest);
  text-align: left;
  cursor: pointer;
  white-space: nowrap;
  background-image: url(${Resources.icon.staticUrl}/images/icon/12/arrow/${(props) => (props.dropdownCheck ? "up" : "down")}/lineal.svg);
  background-position: 95% 50%;
  background-repeat: no-repeat;
  text-overflow: ellipsis;
  overflow: hidden;

  &:focus,
  &:hover {
    border: 1px solid var(--default);
  }
  ${device.up.lg`
    font-size: 15px;
    padding: 0 25px;
  `}

  ${device.down.lg`
    font-size: 13px;
    padding: 0 20px 0 8px;
  `}

  ${(props) => (props.inputClick ? "border: 1px solid var(--default)" : null)};
`;

const DropdownCategoryWrapper = styled.ul`
  display: ${(props) => (props.dropdownCheck ? "block" : "none")};
  width: 100%;
  list-style: none;
  margin-top: 4px;
  border-radius: 8px;
  box-shadow: 4px 4px 16px rgba(0, 0, 0, 0.08), 0px 0px 2px rgba(0, 0, 0, 0.08);
  ${device.down.lg`
    width: 160px;
  `}
`;

const DropdownCategoryItemWrapper = styled.li`
  padding: 9px 24px;
  background: var(--state-white);
  border-bottom: 1px solid var(--cement-lighter);
  cursor: pointer;
  font-size: 16px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  &:nth-child(1) {
    border-radius: 8px 8px 0 0;
  }
  &:last-child {
    border-radius: 0 0 8px 8px;
    border-bottom: unset;
  }
  ${device.up.lg`
    &:hover, &.active {
      background: var(--rug-lightest);
      border-bottom: 2px solid var(--cement-lighter);
      color: var(--cement-darkest);
      font-weight: bold;
    }
  `}

  ${device.down.lg`
    font-size: 14px;
  `}
`;
/* End BĐS */

export const HeaderSearchWrapper = styled.div`
  display: flex;
  justify-content: center;
  position: ${(p) => (p.check ? "fixed" : "")};
  left: 0px;
  top: ${(p) => (p.check ? "0" : "45px")};
  width: 100%;
  height: ${(p) => (p.check ? "100vh" : "auto")};

  z-index: 100;
  background: var(--state-white);

  ${device.up.lg`
    flex: 1;
    position: relative;
    height: unset;
    top: unset;
    margin-top: 10px;
    padding-top: 0px;
  `}
`;

const borderColor = `
  ${device.down.lg`
    border: 1px solid var(--default);
  `}
`

export const Input = styled.input.attrs((props) => ({
  type: "text",
  placeholder: props.placeholder,
}))`
  width: 100%;
  outline: none;
  background-color: var(--state-white);
  border: 1px solid var(--cement-lighter);
  border-radius: 24px;
  color: var(--cement-darkest);
  font-weight: normal;
  z-index: 100;
  ${device.up.lg`
    font-size: 15px;
    box-shadow: 0px 0px 0px 2px #f5f7f9;
    height: 40px;
    padding-right: 72px;
  `};
  ${device.down.lg`
    height: 36px;
    padding-right: 60px;
    font-size:16px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `};
  ${(props) => props.value != '' ? borderColor : ''}
  ${(props) => (props.isEstate ? `${device.up.lg`padding-left:180px`}` : `${device.up.lg`padding-left:14px`}`)};
  ${(props) => (props.isEstate && !props.check ? `${device.down.lg`padding-left:85px`}` : `${device.down.lg`padding-left: 8px`}`)};
  ${(props) => (props.isListing && props.check ? `${device.down.lg`padding-right: 100px`}` : `${device.down.lg`padding-right: 60px;`}`)};
`;

export const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 101;
  max-width: 460px;

  ${device.up.lg`
    height: 40px;
  `}

  ${device.down.lg`
    padding: 0px 6px;
    background: var(--state-white);
    height: 50px;
  `}

  ${Input}:focus {
    border: 1px solid var(--default);
  }
  ${(props) => (props.check ? `${device.down.lg`margin-right: 12px`}` : null)};
`;

export const ButtonArrow = styled.span`
  ${device.down.lg`
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    width: 50px;
    height: 40px;
    border: none;
    background-color: var(--state-white);
    z-index: 200;
    img {
      width: 24px;
      height: 24px;
    }
  `}
  ${device.up.lg`
    display: none;
  `}
`;

export const ButtonClose = styled.span`
  width: 20px;
  height: 20px;
  cursor: pointer;
  background-image: url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGQ9Ik0xNSA1TDUgMTUiIHN0cm9rZT0iIzcxNzM3NSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4NCjxwYXRoIGQ9Ik01IDVMMTUgMTUiIHN0cm9rZT0iIzcxNzM3NSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4NCjwvc3ZnPg0K);
  position: absolute;
  z-index: 100;
  right: 52px;
  }
  ${device.down.lg`
    right: 42px;
  `}
`;

export const ButtonSave = styled.span`
  cursor: pointer;
  background-color: transparent;
  position: absolute;
  z-index: 300;
  ${(props) => (props.isValue ? "right: 82px" : "right: 52px")};
  width: 20px;
  height: 20px;
  > img {
    width: 20px;
    height: 20px;
  }
`;

export const ButtonSearch = styled(CommonIcon)`
  cursor: pointer;
  position: absolute;
  z-index: 100;
  right: 14px;
  ${(props) => (props.check ? `${device.down.lg`right: 14px`}` : null)};
  width: 20px;
  height: 20px;
  background-position: -175px -20px;
`;

export const DropdownSearch = styled.div`
  animation: ease-in 0.3s;
  position: absolute;
  top: 30px;
  background-color: var(--state-white);
  width: 100%;
  max-width: 468px;
  box-shadow: 2px 1px 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  padding: 35px 0 5px 0;
  z-index: 100;
  h3 {
    height: 40px;
    margin-top: 0;
    margin-bottom: 0;
    padding-left: 14px;
    line-height: 40px;
    font-size: 16px;
    font-size: 1rem;
    color: var(--cement-darker);
    font-weight: 700;
  }
  ${device.down.lg`
    top: 15px;
    height: 100vh;
    overflow-y: auto;
    box-shadow: 2px 4px 4px -4px rgba(0, 0, 0, 0.1) ;
  `}
`;

/* BDS Component */

export const CategoryDropdown = (props) => {

  const { navRef, property, inputClick, check, dropdownCheckShow, dropdownCheck, ismobile, setOpenBtnArrow, setCatID } = props;

  const [categories, setCategories] = useState([]);
  const [value, setValue] = useState('');

  useEffect(() => {
    if(property.categories) {
      setCategories(property.categories);
      setValue(property.categories[0].name);
      setCatID(property.categories[0].id);
    }
  }, [property]);

  const onClickHandle = (item) => {
    setValue(item.name);
    setCatID(item.id);
    dropdownCheckShow(!dropdownCheck);
  };

  const buttonHandleClick = () => {
    dropdownCheckShow(!dropdownCheck);
  };


  return (
    <DropdownCategory
      check={check}
      dropdownCheck={dropdownCheck}
    >
      <DropdownCategoryButton
        inputClick={inputClick}
        onClick={buttonHandleClick}
        ismobile={ismobile}
        dropdownCheck={dropdownCheck}
      >
        {value}
      </DropdownCategoryButton>
      <DropdownCategoryWrapper
        dropdownCheck={dropdownCheck}
        ref={navRef}
      >
        {
          categories.map((item) => {
            return (
              <DropdownCategoryItemWrapper
                key={item.id}
                dropdownCheck={dropdownCheck}
                className={value === item.name ? "active" : null}
                onClick={() => onClickHandle(item)}
                title={item.name}
              >
                {item.name}
              </DropdownCategoryItemWrapper>
            );
          })
        }
      </DropdownCategoryWrapper>
    </DropdownCategory>
  );
};
