import React, { useState } from "react";
import {
  Ability,
  FilterClassified,
  FilterItem,
  ModalFooter,
  ModalHeader,
  ModalWrapper
} from "../style";
import { styled } from "styled-components";

const dataEducation = [
  { id: 1, name: "Trung học" },
  { id: 2, name: "Trung học/ nghề" },
  { id: 3, name: "Cao đẳng" },
  { id: 4, name: "Đại học" },
  { id: 5, name: "Sau đại học" },
  { id: 6, name: "Khác" }
];

const dataExperience = [
  { id: 1, name: "< 1 năm" },
  { id: 2, name: "1 - 2 năm" },
  { id: 3, name: "2 - 3 năm" },
  { id: 4, name: "3 - 5 năm" },
  { id: 5, name: "5 - 10 năm" },
  { id: 6, name: "> 10 năm" }
];

const gender = [
  { id: 1, name: "Nam" },
  { id: 2, name: "Nữ" },
  { id: 3, name: "Không phân biệt" }
];

const dataTest = [
  { id: 1, name: "Mặc định" },
  { id: 2, name: "Tuyển gấp" },
  { id: 3, name: "Tin công ty" }
];

const Wrapper = styled.ul`
  list-style: none;
  padding: 16px;
`;

const Title = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  padding-bottom: ${props => (props.isPadding ? "16px;" : "5px;")};
`;

export const ModalAll = props => {
  const { setActive, setInput, item, setActiveSubModal, setLabel } = props;

  return (
    <>
      <ModalHeader label="Bộ lọc" onClose={() => setActive(false)} />

      <Wrapper>
        <Title isPadding={true}>Thông tin công việc</Title>
        <FilterItem
          setInput={setInput}
          item={item}
          label="Ngành nghề"
          setActiveSubModal={setActiveSubModal}
          setLabel={setLabel}
        />
        <FilterItem
          setInput={setInput}
          item={item}
          label="Lương"
          setActiveSubModal={setActiveSubModal}
          setLabel={setLabel}
        />
        <FilterItem
          setInput={setInput}
          item={item}
          label="Loại hình công việc"
          setActiveSubModal={setActiveSubModal}
          setLabel={setLabel}
        />

        <Title>Trình độ học vấn</Title>
        <Ability data={dataEducation} />

        <Title>Kinh nghiệm</Title>
        <Ability data={dataExperience} />

        <Title>Giới tính</Title>
        <Ability data={gender} />

        <Title>Lọc tin theo</Title>
        <FilterClassified data={dataTest} />
      </Wrapper>

      <ModalFooter />
    </>
  );
};
