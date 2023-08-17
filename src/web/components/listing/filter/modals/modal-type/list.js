import React from "react";
import { ModalHeader } from "../style";
import { ModalListGroup } from "./list-group";
import { styled } from "styled-components";

export const InputWrapper = styled.div`
  padding: 0px 16px;
  margin: 16px;
  display: flex;
  align-items: center;
  gap: 4px;
  outline: none;
  padding-right: 40px;
  background-color: #f7f7f7;
  border: 1px solid var(--cement-light);
  border-radius: 8px;
  transition: all 0.1s;
`;

export const Input = styled.input.attrs(props => ({
  type: "text",
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 48px;
  background-color: #f7f7f7;
  font-size: 14px;
  color: #777777;
  font-weight: normal;
`;

export const ButtonSearch = styled.button`
  background: url("/icons/search-icon.svg") center center no-repeat;
  width: 24px;
  height: 24px;
  cursor: pointer;
`;

export const ContentWrapper = styled.div`
  height: calc(100% - 48px);
  padding: 16px 10px;
`;

export const ModalList = props => {
  const { item, setActive, label, setActiveSubModal } = props;

  /** Functions */
  const closeModal = () => {
    setActiveSubModal(false);
  };

  return (
    <>
      <ModalHeader label={label} setActive={setActive} onClose={closeModal} />

      <InputWrapper>
        <ButtonSearch />
        <Input placeholder={`Tìm ${label}`} />
      </InputWrapper>

      <ContentWrapper></ContentWrapper>
    </>
  );
};
