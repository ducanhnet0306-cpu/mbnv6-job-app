import React from "react";
import { ButtonSearch, ContentWrapper, Input, InputWrapper } from "./list";
import { ModalHeader } from "../style";

export const ModalListGroup = props => {
  const { label, setActiveSubModal } = props;
  return (
    <>
      <ModalHeader label="Khu vực" onClose={() => setActiveSubModal(false)} />

      <InputWrapper>
        <ButtonSearch />
        <Input placeholder={`Tìm ${label}`} />
      </InputWrapper>

      <ContentWrapper></ContentWrapper>
    </>
  );
};
